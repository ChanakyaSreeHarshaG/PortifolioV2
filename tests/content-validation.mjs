import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = process.cwd();

function collectFiles(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

const activeSources = [
  ...collectFiles(path.join(ROOT, "data"), [".ts", ".tsx"]),
  ...collectFiles(path.join(ROOT, "lib"), [".ts", ".tsx"]),
  ...collectFiles(path.join(ROOT, "app"), [".ts", ".tsx"]),
  ...collectFiles(path.join(ROOT, "components/layout"), [".ts", ".tsx"]),
  ...collectFiles(path.join(ROOT, "components/sections"), [".ts", ".tsx"]),
  ...collectFiles(path.join(ROOT, "components/motion"), [".ts", ".tsx"]),
  ...collectFiles(path.join(ROOT, "components/visualizations"), [".ts", ".tsx"]),
  ...collectFiles(path.join(ROOT, "components/ui"), [".ts", ".tsx"]),
];

test("no personal phone number leaks in active source files", () => {
  const phonePattern = /\+?91[\s-]?\d{10}|\btel:/i;
  for (const file of activeSources) {
    const content = fs.readFileSync(file, "utf8");
    assert.ok(
      !phonePattern.test(content),
      `Phone number pattern found in ${path.relative(ROOT, file)}`
    );
  }
});

test("no Business Analyst role or stale Accrete Globus text in core portfolio", () => {
  const coreFiles = activeSources.filter(
    (f) =>
      !f.includes(`${path.sep}guides${path.sep}`) &&
      !f.includes(`${path.sep}roadmaps${path.sep}`) &&
      !f.includes(`${path.sep}sql-practice${path.sep}`)
  );
  for (const file of coreFiles) {
    const content = fs.readFileSync(file, "utf8");
    assert.ok(
      !/business\s+analyst/i.test(content),
      `Prohibited 'Business Analyst' reference found in ${path.relative(ROOT, file)}`
    );
    assert.ok(
      !/accrete\s+globus/i.test(content),
      `Prohibited 'Accrete Globus' reference found in ${path.relative(ROOT, file)}`
    );
  }
});

test("no unverified numeric claims or Windows local paths in data/", () => {
  const dataFiles = collectFiles(path.join(ROOT, "data"), [".ts"]);
  const forbidden = ["96%", "84%", "4.2x"];
  const windowsPathPattern = /[A-Z]:\\\\(?:resume|MINE|Users)/i;
  for (const file of dataFiles) {
    const content = fs.readFileSync(file, "utf8");
    for (const token of forbidden) {
      assert.ok(
        !content.includes(token),
        `Forbidden token '${token}' found in ${path.relative(ROOT, file)}`
      );
    }
    assert.ok(
      !windowsPathPattern.test(content),
      `Local Windows path found in ${path.relative(ROOT, file)}`
    );
  }
});

test("unique project and venture slugs with canonical SOZO Connects identity", () => {
  const projectsSrc = fs.readFileSync(path.join(ROOT, "data/projects.ts"), "utf8");
  const projectSlugs = [...projectsSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(projectSlugs.length >= 5, "Expected at least 5 projects");
  assert.equal(
    new Set(projectSlugs).size,
    projectSlugs.length,
    `Duplicate project slugs: ${projectSlugs.join(", ")}`
  );
  assert.ok(
    !projectSlugs.includes("tally-connector"),
    "Tally Connector must not exist as a duplicate project slug"
  );

  const venturesSrc = fs.readFileSync(path.join(ROOT, "data/ventures.ts"), "utf8");
  const ventureSlugs = [...venturesSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(
    ventureSlugs,
    ["sozo-connects", "sozo"],
    "Expected SOZO Connects first and SOZO second"
  );
});

test("required public assets exist and stay within budget", () => {
  const portrait = path.join(ROOT, "public/images/chanakya-hero-v2-portrait.webp");
  const og = path.join(ROOT, "public/images/og-portfolio.png");
  const resume = path.join(ROOT, "public/Resume/chanakyasreeharsha.pdf");

  assert.ok(fs.existsSync(portrait), "Approved Hero V2 transparent portrait WebP missing");
  assert.ok(fs.statSync(portrait).size <= 250 * 1024, "Portrait exceeds 250KB budget");
  assert.ok(fs.existsSync(og), "OG image missing");
  assert.ok(fs.existsSync(resume), "Public résumé PDF missing");
  assert.ok(!fs.existsSync(path.join(ROOT, "mydata.txt")), "Stale mydata.txt must be removed");
});

test("featured credentials order, expiry removal, and preview privacy guardrails", () => {
  const credsSrc = fs.readFileSync(path.join(ROOT, "data/credentials.ts"), "utf8");
  const expectedIds = ["dp-700", "pl-300", "oci-ds-2025", "nptel-dap-2024", "ielts-academic"];
  const actualIds = [...credsSrc.matchAll(/id:\s*"([^"]+)"/g)].map((m) => m[1]).slice(0, 5);
  assert.deepEqual(actualIds, expectedIds, "Featured credential order must stay locked");
  assert.ok(
    !/Generative AI Professional/i.test(credsSrc),
    "Expired Oracle Generative AI Professional must not appear in featured credentials"
  );

  // Ensure no sensitive credential numbers, roll numbers, or local Windows paths leak in source
  const forbiddenIds = [
    "9491B9FC7E66B1F1",
    "70C49B-Q68688",
    "20D6ED45E7BD7847",
    "D843DE-A39C93",
    "100754188OCI25DSOCP",
    "100754188OCI2024GAIOCP",
    "NPTEL24CS20S1057406742",
  ];
  for (const file of activeSources) {
    const content = fs.readFileSync(file, "utf8");
    for (const token of forbiddenIds) {
      assert.ok(
        !content.includes(token),
        `Private credential identifier leaked in ${path.relative(ROOT, file)}`
      );
    }
  }

  // Ensure public/images/credentials contains ONLY the 4 sanitized WebP previews (zero PDFs, zero IELTS)
  const credDir = path.join(ROOT, "public/images/credentials");
  assert.ok(fs.existsSync(credDir), "Sanitized credentials preview directory missing");
  const files = fs.readdirSync(credDir).sort();
  assert.deepEqual(
    files,
    [
      "dp-700-preview.webp",
      "nptel-data-analytics-preview.webp",
      "oracle-ds-preview.webp",
      "pl-300-preview.webp",
    ],
    `Unexpected files in public/images/credentials: ${files.join(", ")}`
  );
});
