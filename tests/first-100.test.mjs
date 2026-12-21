import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const script = readFileSync(new URL("../first-100/invitation.js", import.meta.url), "utf8");
const invitation = "abc12345-0000-4000-9000-abcdefabcdef";

function visit(hash) {
  const fields = { open: { hidden: true }, instructions: {} };
  const location = { hash, pathname: "/Allet-Legal/first-100/" };
  vm.runInNewContext(script, {
    location, document: { getElementById: key => fields[key] },
    history: { replaceState: (_, __, path) => { fields.scrubbed = path; } },
  });
  return fields;
}

test("a human tap opens only the Allet app and removes the fragment from browser history", () => {
  for (const [prefix, scheme] of [["", "xyz.allet"], ["staging/", "xyz.allet.staging"]]) {
    const { open, scrubbed } = visit("#" + prefix + invitation);
    assert.equal(open.href, scheme + "://first-100/redeem?id=" + invitation);
    assert.equal(open.hidden, false);
    assert.equal(scrubbed, "/Allet-Legal/first-100/");
  }
});

test("incomplete or modified links never navigate", () => {
  for (const fragment of ["", "#", "#" + invitation + "&owner=1", "#javascript:alert(1)", "#test/" + invitation]) {
    assert.deepEqual(visit(fragment).open, { hidden: true });
  }
});

test("the return page loads local assets and keeps the action hidden until it validates a fragment", () => {
  const page = new URL("../first-100/index.html", import.meta.url);
  const html = readFileSync(page, "utf8");
  assert.match(html, /<a id="open" hidden>/);
  assert.match(html, /<meta name="referrer" content="no-referrer">/);
  assert.match(html, /<script src="invitation\.js" defer>/);
  const sources = [...html.matchAll(/src="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(sources, ["invitation.js", "../assets/email/wordmark.png", "../assets/email/first-100-hero.png"]);
  for (const path of sources) assert.ok(readFileSync(new URL(path, page)).length > 0);
});
