import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, it } from "node:test";

import { listSiteUrls, normalizeUrl } from "./list-site-urls.mjs";

describe("normalizeUrl", () => {
  it("drops a trailing slash", () => {
    assert.equal(normalizeUrl("/manual/forums/"), "/manual/forums");
  });

  it("collapses index.html", () => {
    assert.equal(normalizeUrl("/manual/index.html"), "/manual");
  });

  it("keeps the root", () => {
    assert.equal(normalizeUrl("/"), "/");
    assert.equal(normalizeUrl("/index.html"), "/");
  });

  it("keeps a route named index", () => {
    assert.equal(normalizeUrl("/api/index"), "/api/index");
    assert.equal(normalizeUrl("/api/index/"), "/api/index");
  });

  it("drops .html and adds a leading slash", () => {
    assert.equal(normalizeUrl("devs/xenforo-cli.html"), "/devs/xenforo-cli");
  });
});

describe("listSiteUrls", () => {
  let fixtureDir = "";

  before(async () => {
    fixtureDir = await mkdtemp(path.join(tmpdir(), "list-site-urls-"));

    for (const file of [
      "index.html",
      "404.html",
      "manual.html",
      "api.html",
      "api/index.html",
      "upgrade/index.html",
      "devs/index.html",
      "devs/xenforo-cli.html",
      "assets/js/chunk.html",
      "sitemap.xml",
    ]) {
      const target = path.join(fixtureDir, file);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, "");
    }
  });

  after(async () => {
    await rm(fixtureDir, { recursive: true, force: true });
  });

  it("lists HTML pages, sorted, without assets or the 404 page", () => {
    assert.deepEqual(listSiteUrls(fixtureDir), [
      "/",
      "/api",
      "/api/index",
      "/devs",
      "/devs/xenforo-cli",
      "/manual",
      "/upgrade",
    ]);
  });
});
