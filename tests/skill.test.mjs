import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { prepare, build, validate, render } from "../skills/ttok-slides/scripts/build.mjs";
import { publishDeck, matches, verify } from "../skills/ttok-slides/scripts/publish.mjs";
import { deliver } from "../skills/ttok-slides/scripts/deliver.mjs";
import { review } from "../skills/ttok-slides/scripts/quality.mjs";
const file = "skills/ttok-slides/assets/examples/moon.json",
  url = "https://demo.here.now/";
const read = (p) => readFileSync(p, "utf8");
const payload = (page) => JSON.parse(page.split('id="deck">')[1].split("</script>")[0]);
function tmp(t) {
  const d = mkdtempSync(join(tmpdir(), "ttok-"));
  t.after(() => rmSync(d, { recursive: true, force: true }));
  return join(d, "kit");
}
function host({ fail = false, expiresAt = new Date(Date.now() + 85900000).toISOString() } = {}) {
  const log = [],
    mock = async (u, o) => {
      const method = o.method || "GET";
      log.push(method);
      assert.equal(o.headers?.Authorization, undefined);
      if (method === "POST" && u.endsWith("/publish")) {
        const { files, ttlSeconds } = JSON.parse(o.body);
        assert.equal(ttlSeconds, 86400);
        assert.equal(files.length, 1);
        assert.equal(files[0].path, "index.html");
        return Response.json({
          slug: "demo",
          siteUrl: url,
          claimToken: "sensitive",
          expiresAt,
          upload: {
            versionId: "v",
            finalizeUrl: "https://here.now/api/v1/publish/demo/finalize",
            uploads: [{ url: "https://test.r2.cloudflarestorage.com/a", path: "index.html" }],
          },
        });
      }
      if (method === "PUT") {
        mock.html = o.body;
        assert.ok(!mock.html.includes('"notes":'));
        return new Response();
      }
      if (method === "POST" && u.endsWith("/finalize"))
        return Response.json(fail ? {} : { currentVersionId: "v" });
      assert.equal(u, url);
      assert.equal(method, "GET");
      return new Response(mock.html, { headers: { "content-type": "text/html; charset=UTF-8" } });
    };
  mock.log = log;
  return mock;
}
test("demo matches a fresh build and includes a self-contained lab", () => {
  const page = build(file);
  assert.equal(page, read("docs/moon.html"));
  const d = payload(page);
  assert.equal(d.slides.length, 9);
  assert.ok(d.slides[4].html.includes("<canvas"));
  assert.deepEqual(review(d, { lesson: true }).errors, []);
  assert.equal(page.match(/<script/g).length, 2);
});
test("invalid index, duplicate choice, unknown/private fields, external scripts and duration mismatches fail", () => {
  for (const mutate of [
    (d) => (d.slides[2].answer = 3),
    (d) => (d.slides[2].options[1] = d.slides[2].options[0]),
    (d) => (d.privateNotes = "no"),
    (d) => (d.slides[1].notesPrivate = "no"),
    (d) => (d.slides[2].image = "https://example.org/pic.jpg"),
    (d) => (d.slides[4].html = '<script src="https://example.org/file"></script>'),
    (d) => (d.duration = 21),
    (d) => d.slides[5].items[2].push("private"),
  ]) {
    const d = prepare(file);
    mutate(d);
    assert.throws(() => validate(d));
  }
});
test("lesson review catches missing notes, placeholders and meaningless explanations", () => {
  const d = prepare(file);
  delete d.slides[4].notes;
  d.slides[5].body = "TODO";
  d.slides[2].explain = d.slides[2].options[2];
  assert.equal(review(d, { lesson: true }).errors.length, 3);
});
test("deck text never becomes a script tag", () => {
  const d = prepare(file);
  d.title = d.slides[0].title = "</script><script>alert(1)</script>";
  const page = render(d);
  assert.equal(page.match(/<script/g).length, 2);
  assert.equal(payload(page).title, d.title);
});
test("offline default never uploads and cannot reuse a stale folder", async (t) => {
  const dir = tmp(t);
  let sent = false;
  const r = await deliver(file, dir, {
    request: () => {
      sent = true;
    },
  });
  assert.ok(!sent && !r.url && !existsSync(join(dir, "qr.png")));
  assert.ok(existsSync(join(dir, "presenter.html")) && existsSync(join(dir, "audience.html")));
  await assert.rejects(
    deliver(file, dir, {
      online: true,
      request: () => {
        sent = true;
      },
    }),
  );
  assert.equal(sent, false);
});
test("one chosen theme, same teaching content, no credentials or notes in public deck", async (t) => {
  const dir = tmp(t),
    request = host();
  const r = await deliver(file, dir, { theme: "paper", online: true, lesson: true, request });
  assert.equal(r.verified, true);
  assert.equal(r.url, url);
  assert.deepEqual(request.log, ["POST", "PUT", "POST", "GET"]);
  const teacher = payload(read(join(dir, "teacher.html"))),
    student = payload(request.html);
  assert.equal(student.theme, "paper");
  assert.ok(teacher.slides.every((s) => s.notes));
  assert.equal(teacher.sharing.url, r.url);
  assert.equal(teacher.sharing.png, readFileSync(join(dir, "qr.png")).toString("base64"));
  assert.equal(read(join(dir, "link.txt")).split("\n")[0], r.url);
  for (const name of ["teacher.html", "student.html", "delivery.json", "link.txt"])
    assert.equal(read(join(dir, name)).includes("sensitive"), false);
  delete teacher.sharing;
  teacher.slides.forEach((s) => delete s.notes);
  assert.deepEqual(teacher, student);
  assert.equal(request.html, read(join(dir, "student.html")));
  assert.ok(!existsSync(join(dir, ".pending.json")));
});
test("uncertain finalize preserves files, no stale QR, recheck is GET only", async (t) => {
  const dir = tmp(t),
    request = host({ fail: true });
  await assert.rejects(deliver(file, dir, { online: true, request }));
  assert.ok(!existsSync(join(dir, "qr.png")) && !existsSync(join(dir, "link.txt")));
  assert.ok(
    existsSync(join(dir, "presenter.html")) &&
      !read(join(dir, ".pending.json")).includes("sensitive"),
  );
  await assert.rejects(deliver(file, dir, { theme: "paper", recheck: true, request }));
  const r = await deliver(file, dir, { recheck: true, request });
  assert.ok(r.verified);
  assert.deepEqual(request.log, ["POST", "PUT", "POST", "GET"]);
});
test("read-back rejects wrong player, missing HTML and expired links", async () => {
  const h = build(file, { publicCopy: true });
  assert.equal(matches(h, h.replace("function jump", "function broken")), false);
  assert.equal(
    matches(h, h.replace("<head>", '<head><meta property="og:title" content="demo">')),
    true,
  );
  const r = { url, expiresAt: new Date(Date.now() + 100000).toISOString() };
  assert.equal(await verify(h, r, async () => new Response("no", { status: 404 }), [0]), false);
  await assert.rejects(
    verify(h, { url, expiresAt: "2020-01-01" }, () => assert.fail("should not fetch")),
  );
  await assert.rejects(publishDeck(prepare(file), { request: host({ expiresAt: "invalid" }) }));
});
import { standalone } from "../tools/site.mjs";
test("web converter and installed skill use one player and one validator", () => {
  assert.equal(read("docs/make.html"), standalone());
});
test("ordinary talks require no classroom fields or student activities", async (t) => {
  const dir = tmp(t),
    request = host();
  const r = await deliver("skills/ttok-slides/assets/examples/meeting.json", dir, {
    request,
    online: true,
  });
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings, []);
  assert.equal(r.presenter, "presenter.html");
  assert.equal(r.audience, "audience.html");
  assert.equal(r.quizzes, 0);
  assert.equal(r.speakerNotes, 6);
  assert.equal(read(join(dir, r.audience)), request.html);
  assert.equal(payload(read(join(dir, r.presenter))).sharing.url, r.url);
  assert.equal(
    payload(request.html).slides.some((s) => s.notes),
    false,
  );
  assert.doesNotMatch(read(join(dir, r.presenter)), /수업|교사용|학생용/);
  assert.equal("teacher" in r, false);
  assert.equal("student" in r, false);
});
test("reject malformed comparison, timeline, metric or unsafe SVG", () => {
  const deck = { lang: "en", theme: "clear", title: "A talk" };
  for (const slide of [
    {
      type: "compare",
      columns: ["First", "Second"],
      rows: [
        ["Cost", "x"],
        ["Time", "A", "B"],
      ],
    },
    {
      type: "timeline",
      items: [
        ["Now", "Here"],
        ["Next", "There"],
      ],
    },
    { type: "metric", value: "45" },
    { type: "visual", svg: "<svg><script>alert(1)</script></svg>", alt: "x" },
  ])
    assert.throws(() => validate({ ...deck, slides: [{ title: "Claim", ...slide }] }));
  validate({ ...deck, slides: [{ type: "focus", title: "Open the gallery in May" }] });
});

import { finish, handoff } from "../skills/ttok-slides/scripts/auto.mjs";
import { writeFileSync } from "node:fs";
test("one agent action returns a matching chat packet and recovers uncertain finalization once", async (t) => {
  for (const fail of [false, true]) {
    const request = host({ fail }),
      dir = tmp(t);
    const out = await finish(file, dir, { request });
    assert.equal(out.complete, true);
    assert.ok(out.message.includes(url));
    assert.deepEqual(out.attachments, ["qr.png", "presenter.html", "audience.html"]);
    assert.equal(out.inlineImage, "qr.png");
    assert.deepEqual(out, JSON.parse(read(join(dir, "send.json"))));
    assert.deepEqual(request.log, ["POST", "PUT", "POST", "GET"]);
    writeFileSync(join(dir, "qr.png"), "stale");
    assert.throws(() => handoff(dir), /do not match/);
  }
});
test("auto prevents publication of private material, keeps both files and never issues an unverified QR", async (t) => {
  const dir = tmp(t),
    request = host();
  const src = dir + ".json";
  writeFileSync(
    src,
    JSON.stringify({ title: "대외비", slides: [{ type: "focus", title: "문의 010-0000-0000" }] }),
  );
  await assert.rejects(finish(src, dir, { request }), /Private material/);
  assert.equal(request.log.length, 0);
  for (const name of ["presenter.html", "audience.html"]) assert.ok(existsSync(join(dir, name)));
  for (const name of ["qr.png", "send.json", "link.txt"]) assert.ok(!existsSync(join(dir, name)));
});
test("a blocked upload never sends a false success packet", async (t) => {
  const dir = tmp(t),
    request = async () => new Response(null, { status: 403 });
  await assert.rejects(finish(file, dir, { request }), /403/);
  assert.ok(existsSync(join(dir, "audience.html")));
  assert.ok(!existsSync(join(dir, "send.json")) && !existsSync(join(dir, "qr.png")));
});

test("scene source contains checks while exports omit author metadata and protect speaker notes", () => {
  const deck = prepare("skills/ttok-slides/assets/examples/cafe.json");
  const s = deck.slides[1];
  assert.deepEqual(review(deck).errors, []);
  assert.equal(s.checks.length, 4);
  for (const publicCopy of [true, false]) {
    const out = payload(render(deck, { publicCopy })).slides[1];
    assert.equal(out.fallback, s.fallback);
    assert.equal("notes" in out, !publicCopy);
    assert.equal("checks" in out, false);
    assert.ok(out.html.includes("staff2"));
  }
  assert.equal(s.checks.length, 4);
  for (const fields of [
    { fallback: "" },
    { html: "<script src='//example.org/script'></script>" },
    { checks: [{ click: "btn", set: "slider", value: "3", read: "out", expect: "ok" }] },
    { checks: [{ read: "#out", expect: "ok" }] },
    { checks: [{ read: "out", expect: "ok", script: "no" }] },
  ]) {
    const copy = structuredClone(deck);
    Object.assign(copy.slides[1], fields);
    assert.throws(() => validate(copy));
  }
});
test("published examples and quickstart JSON validate against the shared authoring model", () => {
  for (const doc of ["docs/start.md", "skills/ttok-slides/references/authoring.md"]) {
    for (const [, sample] of read(doc).matchAll(/```json\s*([\s\S]*?)```/g)) {
      const value = JSON.parse(sample);
      const d = value.slides
        ? value
        : { lang: "ko", theme: "clear", title: "Example", slides: [value] };
      validate(d);
      assert.deepEqual(review(d).errors, []);
    }
  }
});

test("subject-specific design, accessible colors and intentional palette overrides", () => {
  const d = prepare(file);
  assert.equal(d.slides[0].layout, "spread");
  assert.equal(d.design.typeface, "sans");
  assert.deepEqual(payload(render(d, { publicCopy: true })).design, d.design);
  assert.equal(prepare(file, { theme: "paper" }).design, undefined);
  for (const change of [
    { accent: d.design.paper },
    { ink: "#000000" },
    { paper: "red" },
    { typeface: "remote" },
    { fontUrl: "x" },
  ]) {
    assert.throws(() => validate({ ...d, design: { ...d.design, ...change } }));
  }
  for (const slide of [
    { type: "focus", layout: "plate" },
    { type: "visual", layout: "spread" },
    { type: "visual", layout: "brochure" },
  ]) {
    assert.throws(() =>
      validate({ title: "A", theme: "paper", lang: "en", slides: [{ title: "A", ...slide }] }),
    );
  }
});

test("editorial checks highlight specific pages without rejecting a deliberate pattern", () => {
  const d = {
    lang: "ko",
    theme: "paper",
    title: "샘플",
    slides: ["함께 알아볼까요?", "누구일까요?", "어딜까요?"].map((title, i) => ({
      type: "focus",
      title: "**" + title + "**",
      label: i + 1 + " / START",
    })),
  };
  const { errors, warnings } = review(d);
  assert.deepEqual(errors, []);
  for (const part of [
    "title emphasis",
    "question titles",
    "numbered labels",
    "Generic transition",
  ]) {
    assert.ok(warnings.some((w) => w.includes(part)));
  }
  assert.ok(warnings.some((w) => w.includes("1, 2, 3")));
  assert.equal(
    review(prepare(file)).warnings.some((w) => w.includes("question titles")),
    false,
  );
});
