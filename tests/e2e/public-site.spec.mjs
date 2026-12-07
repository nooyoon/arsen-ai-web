import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const publicPages = [
  "index.html",
  "education.html",
  "paid-class.html",
  "free-class.html",
  "store.html",
  "yoonbot.html",
  "blog-automation.html",
  "cases.html",
  "consulting.html",
  "contact.html",
  "legal-checklist.html",
];

// Pages whose forms collect name/phone in the production tree (deploy 03566e8e).
// The production homepage no longer carries a consultation form.
const formPages = ["consulting.html", "paid-class.html", "store.html", "yoonbot.html"];

// Pages that carry the production shared header (public346/public.js) in this repo.
const sharedHeaderPages = [
  "index.html",
  "education.html",
  "paid-class.html",
  "free-class.html",
  "store.html",
  "consulting.html",
  "links.html",
  "blog-automation.html",
  "cases.html",
  "contact.html",
  "legal-checklist.html",
  "yoonbot.html",
];
const sharedHeaderRoutes = ["/plaza", "/contest/", "/together"];

// Production sections imported byte-for-byte from deploy tree 03566e8e
// (plaza, contest, together, mailbox self-host guide, prompts, plus the
// playbook, ai-assistants, privacy and terms pages they link to).
const productionSectionPages = [
  "plaza.html",
  "plaza/w/first.html",
  "together.html",
  "contest/",
  "mailbox/self-host/",
  "mailbox/self-host/pc/",
  "mailbox/self-host/phone/",
  "prompts/",
  "prompts/archive/",
  "prompts/archive/one-cell/",
  "playbook/",
  "ai-assistants/",
  "ai-assistants/setup/",
  "privacy.html",
  "terms.html",
];
const renderedPages = [...publicPages, ...productionSectionPages];

// Production yoonbot.html (deploy 03566e8e) reads a pinned pilot release
// contract served from this repository, not the apply API.
const yoonbotReleasePath = "/downloads/yoonbot/pilot-release.json";
const yoonbotReleaseEndpoint = `http://127.0.0.1:4173${yoonbotReleasePath}`;
const consultationEndpoint = "https://apply.arsen-ai.com/api/consultations";
const memberSystemOrigin = "http://127.0.0.1:8124";
const yoonbotReadyRelease = JSON.parse(fs.readFileSync(path.join(rootDir, yoonbotReleasePath.slice(1)), "utf8"));

const yoonbotInvalidReleases = [
  ["non-HTTPS artifact URL", { artifact_download_url: "http://arsen-ai.com/downloads/yoonbot/YoonBot-Setup-1.1.3.exe" }],
  ["malformed sha256", { sha256: "not-a-real-sha" }],
  ["zero size", { size_bytes: 0 }],
  ["negative size", { size_bytes: -128 }],
  ["non-numeric size", { size_bytes: "88169320" }],
  ["artifact basename not matching latest_version", { artifact_name: "YoonBot-Setup-1.1.0.exe" }],
  ["empty latest_version", { latest_version: "" }],
  ["download not ready", { download_ready: false }],
  // The page pins the exact pilot build; any other build must stay disabled
  // until the page itself is updated and reviewed.
  ["signed channel instead of the pinned pilot", { distribution_channel: "stable" }],
  ["code signing status changed", { code_signing_status: "signed" }],
  [
    "different but self-consistent version",
    {
      latest_version: "9.9.9",
      artifact_name: "YoonBot-Setup-9.9.9.exe",
      artifact_download_url: "https://arsen-ai.com/downloads/yoonbot/YoonBot-Setup-9.9.9.exe",
    },
  ],
  ["different well-formed sha256", { sha256: "0f".repeat(32) }],
  ["different size", { size_bytes: 52428800 }],
];

function mockYoonbotRelease(page, body, status = 200) {
  return page.route(yoonbotReleaseEndpoint, (route) =>
    route.fulfill({
      status,
      contentType: "application/json",
      headers: { "access-control-allow-origin": "*" },
      body: JSON.stringify(body),
    }),
  );
}

// Records consultation POSTs instead of letting them reach the production API.
async function captureConsultations(page) {
  const posts = [];
  await page.route(consultationEndpoint, (route) => {
    if (route.request().method() === "POST") posts.push(route.request().postDataJSON());
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: { "access-control-allow-origin": "*" },
      body: JSON.stringify({ ok: true }),
    });
  });
  return posts;
}

function captureYoonbotConsoleErrors(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    // The deliberately failing mocked release request is the simulated
    // condition itself; page code must stay error-free in every state.
    const fromReleaseEndpoint =
      message.location().url.includes(yoonbotReleasePath) || message.text().includes(yoonbotReleasePath);
    if (message.type() === "error" && !fromReleaseEndpoint) errors.push(message.text());
  });
  return errors;
}

async function expectYoonbotFailClosed(page) {
  const downloadLink = page.locator("#yoonbotDownloadLink");
  await expect(page.locator("#yoonbotReleaseStatus")).toHaveText("릴리스 준비 중");
  await expect(page.locator("#yoonbotReleaseStatus")).toHaveAttribute("data-release-state", "unavailable");
  await expect(downloadLink).toHaveAttribute("aria-disabled", "true");
  await expect(downloadLink).not.toHaveAttribute("href", /.*/);
  await expect(page.locator("#yoonbotReleaseMeta")).toBeHidden();
}

async function attachYoonbotScreenshot(page, testInfo, stateName) {
  await page.locator("#download").scrollIntoViewIfNeeded();
  // Capture evidence only after the section's reveal transition has settled.
  await expect
    .poll(() =>
      page.evaluate(() =>
        [...document.querySelectorAll("#download [data-animate]")].every(
          (el) => el.classList.contains("is-visible") && getComputedStyle(el).opacity === "1",
        ),
      ),
    )
    .toBeTruthy();
  const screenshotPath = testInfo.outputPath(`yoonbot-${stateName}-${testInfo.project.name}.png`);
  await page.screenshot({ path: screenshotPath, fullPage: false });
  await testInfo.attach(`yoonbot-${stateName}`, { path: screenshotPath, contentType: "image/png" });
  return screenshotPath;
}

function assertLocalLinksExist(hrefs, pagePath) {
  for (const href of hrefs) {
    if (!href || href.startsWith("#") || /^(mailto:|tel:)/.test(href)) continue;
    const target = new URL(href, `http://127.0.0.1:4173/${pagePath}`);
    if (target.origin !== "http://127.0.0.1:4173") continue;
    const relativePath = decodeURIComponent(target.pathname).replace(/^\//, "") || "index.html";
    expect(path.resolve(rootDir, relativePath).startsWith(rootDir)).toBeTruthy();
    // Cloudflare Pages serves /name from name.html and /dir/ from dir/index.html.
    const candidates = relativePath.endsWith("/")
      ? [`${relativePath}index.html`]
      : [relativePath, `${relativePath}.html`];
    expect(
      candidates.some((candidate) => fs.existsSync(path.resolve(rootDir, candidate))),
      `${pagePath} -> ${href}`,
    ).toBeTruthy();
  }
}

test.describe("public page rendering", () => {
  for (const pagePath of renderedPages) {
    test(`${pagePath} renders without local asset failures or horizontal overflow`, async ({ page }) => {
      const pageErrors = [];
      const failedAssets = [];
      page.on("pageerror", (error) => pageErrors.push(error.message));
      page.on("response", (response) => {
        const url = new URL(response.url());
        if (url.origin === "http://127.0.0.1:4173" && response.status() >= 400 && url.pathname !== "/favicon.ico") {
          failedAssets.push(`${response.status()} ${url.pathname}`);
        }
      });

      await page.goto(`/${pagePath}`, { waitUntil: "domcontentloaded" });
      await expect(page.locator("body")).toBeVisible();
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
      expect(pageErrors).toEqual([]);
      expect(failedAssets).toEqual([]);

      const hrefs = await page.locator("a[href]").evaluateAll((links) => links.map((link) => link.getAttribute("href")));
      assertLocalLinksExist(hrefs, pagePath);
    });
  }
});

test("public navigation does not expose the draft AI card gallery", async ({ page }) => {
  for (const pagePath of renderedPages) {
    await page.goto(`/${pagePath}`, { waitUntil: "domcontentloaded" });
    await expect(page.locator('a[href="student-ai-cards.html"]')).toHaveCount(0);
  }
  expect(fs.readFileSync(path.join(rootDir, "_redirects"), "utf8")).toContain("/student-ai-cards.html /cases.html 302");
});

test("every recruitment surface points to the course application form", async ({ page }) => {
  const memberSystemRequests = [];
  page.on("request", (request) => {
    if (request.url().startsWith(memberSystemOrigin)) memberSystemRequests.push(request.url());
  });
  const surfaces = {
    "index.html": "/paid-class#apply",
    "education.html": "paid-class.html#apply",
    "free-class.html": "paid-class.html#apply",
    "consulting.html": "paid-class.html#apply",
  };
  for (const [pagePath, href] of Object.entries(surfaces)) {
    await page.goto(`/${pagePath}`, { waitUntil: "domcontentloaded" });
    await expect(page.locator(`main a[href="${href}"]`).first()).toBeVisible();
  }
  await page.goto("/paid-class.html#apply", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#apply form[data-course-apply]")).toHaveCount(1);
  await expect(page.locator("#apply")).toContainText("주말 원데이 · 1인 50만 원(부가세 포함)");
  await expect(page.locator("#apply")).toContainText("목요일 멤버십 · 30만 원(부가세 포함) · 4회");
  // The retired cohort lookup must not come back and no stale cohort label may remain.
  expect(memberSystemRequests).toEqual([]);
  for (const pagePath of ["index.html", "education.html", "paid-class.html", "free-class.html"]) {
    const source = fs.readFileSync(path.join(rootDir, pagePath), "utf8");
    expect(source).not.toContain("2기");
    expect(source).not.toContain("data-cohort");
  }
});

test("course application sends only a complete, consented choice", async ({ page }) => {
  const posts = await captureConsultations(page);
  await page.goto("/paid-class.html#apply", { waitUntil: "domcontentloaded" });
  const form = page.locator("form[data-course-apply]");
  const dates = form.locator("[data-course-dates]");
  const prior = form.locator("#course-prior");
  // The form slides in (data-animate); interact only after the reveal settles.
  await form.scrollIntoViewIfNeeded();
  await expect
    .poll(() => form.evaluate((el) => el.classList.contains("is-visible") && getComputedStyle(el).opacity === "1"))
    .toBeTruthy();

  await expect(dates).toBeHidden();
  await form.locator('input[name="course"][value="membership"]').check();
  await expect(form.locator("[data-membership-note]")).toBeVisible();
  await expect(prior).toBeVisible();
  await expect(prior).toBeEnabled();
  await expect(dates).toBeHidden();

  await form.locator('input[name="course"][value="oneday"]').check();
  await expect(dates).toBeVisible();
  await expect(prior).toBeHidden();
  await expect(prior).toBeDisabled();

  const success = form.locator("[data-success]");
  const submit = form.locator('button[type="submit"]');
  const optionalConsent = form.locator('input[name="consent_optional"]');
  // Playwright reads disabled state from controls, so check one inside the
  // disabled <fieldset data-optional-fields>.
  const optionalFields = form.locator("[data-optional-fields] #course-job");
  const optionalKeys = ["job", "job_other", "ai_level", "purposes", "purpose_note", "referral", "referral_other"];
  const fillRequired = async () => {
    await form.locator('input[name="course"][value="oneday"]').check();
    await form.locator('input[name="course_date"][value="12/20(일)"]').check();
    await form.locator("#course-want").fill("가게 소개 쇼츠");
    await form.locator("#course-assets").fill("없음");
    await form.locator("#course-name").fill("테스트");
    await form.locator("#course-phone").fill("010-0000-0000");
  };

  await form.locator('input[name="course_date"][value="12/20(일)"]').check();
  await fillRequired();
  // Native validation must block submission until both required consents are given.
  await submit.click();
  await expect(success).toBeHidden();
  await form.locator('input[name="consent_privacy"]').check();
  await submit.click();
  await expect(success).toBeHidden();
  expect(posts).toEqual([]);
  await form.locator('input[name="consent_age14"]').check();

  // Optional items stay locked until the separate optional consent is checked,
  // and values typed while consented are dropped once consent is withdrawn.
  await expect(optionalFields).toBeDisabled();
  await optionalConsent.check();
  await expect(optionalFields).toBeEnabled();
  await form.locator("#course-job").selectOption("other");
  await expect(form.locator("#course-job-other")).toBeVisible();
  await form.locator("#course-job-other").fill("꽃집");
  await form.locator('input[name="ai_level"][value="work"]').check();
  await form.locator('input[name="purposes"][value="automation"]').check();
  await optionalConsent.uncheck();
  await expect(optionalFields).toBeDisabled();
  await expect(form.locator("#course-job-other")).toBeHidden();

  await submit.click();
  await expect(success).toBeVisible();
  await expect(success).toContainText("신청이 접수되었습니다");
  expect(posts).toHaveLength(1);
  const [payload] = posts;
  expect(payload).toMatchObject({
    source: "course_oneday_202612",
    topic: "주말 원데이 · 12/20(일)",
    product_interest: "주말 원데이 · 1인 50만 원 · 10:00~18:00 · 영등포시장역",
    name: "테스트",
    phone: "010-0000-0000",
    consent_privacy: true,
    consent_age14: true,
    consent_version: "course-apply-2026-12-v1",
    consent_optional: false,
    marketing_sms: false,
    marketing_kakao: false,
  });
  expect(payload.message).toContain("희망 날짜: 12/20(일)");
  for (const raw of ["course", "course_date", "course_prior", "course_want", "course_assets", ...optionalKeys]) {
    expect(payload).not.toHaveProperty(raw);
  }

  // Second application: optional consent and one marketing channel, chosen separately.
  await fillRequired();
  await form.locator('input[name="consent_privacy"]').check();
  await form.locator('input[name="consent_age14"]').check();
  await optionalConsent.check();
  await form.locator("#course-job").selectOption("owner");
  await form.locator('input[name="purposes"][value="automation"]').check();
  await form.locator('input[name="purposes"][value="content"]').check();
  await form.locator('input[name="marketing_kakao"]').check();
  await submit.click();
  await expect.poll(() => posts.length).toBe(2);
  expect(posts[1]).toMatchObject({
    consent_optional: true,
    job: "owner",
    purposes: ["automation", "content"],
    marketing_sms: false,
    marketing_kakao: true,
  });
  expect(posts[1]).not.toHaveProperty("job_other");
  // The policy link on the form must land on the course-application section.
  await expect(form.locator('a[href="/privacy#course-apply"]')).toHaveCount(1);
  expect(fs.readFileSync(path.join(rootDir, "privacy.html"), "utf8")).toContain('id="course-apply"');
});

test("mobile menus preserve the primary public routes", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile-only interaction");
  for (const pagePath of sharedHeaderPages) {
    await page.goto(`/${pagePath}`, { waitUntil: "domcontentloaded" });
    const commonMenu = page.locator("header.public-bar .public-menu");
    await expect(commonMenu, pagePath).toBeVisible();
    await commonMenu.click();
    const drawer = page.locator("dialog#public-menu-dialog");
    await expect(drawer, pagePath).toBeVisible();
    for (const route of sharedHeaderRoutes) {
      await expect(drawer.locator(`.drawer-nav a[href$="${route}"]`), `${pagePath} ${route}`).toBeVisible();
    }
    await drawer.locator(".public-close").click();
    await expect(drawer).toBeHidden();
  }
  // Legacy pages keep their own service menu below the shared bar.
  for (const pagePath of ["education.html", "blog-automation.html"]) {
    await page.goto(`/${pagePath}`, { waitUntil: "domcontentloaded" });
    const serviceMenu = page.locator("#menuBtn");
    await expect(serviceMenu).toHaveText("서비스 메뉴");
    await serviceMenu.click();
    await expect(page.locator('#mobileMenu a[href="education.html"]'), pagePath).toBeVisible();
    await expect(page.locator('#mobileMenu a[href="https://apply.arsen-ai.com/frontend/study.html"]'), pagePath).toBeVisible();
  }
});

test("homepage and legacy pages share the production header geometry", async ({ page }) => {
  const readHeader = async (pagePath) => {
    await page.goto(`/${pagePath}`, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("header.public-bar")).toHaveCount(1);
    return page.evaluate(() => {
      const box = (selector) => {
        const element = document.querySelector(selector);
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return {
          x: Math.round(rect.x),
          y: Math.round(rect.y),
          height: Math.round(rect.height),
          fontSize: style.fontSize,
          fontWeight: style.fontWeight,
          display: style.display,
        };
      };
      return {
        bar: box("header.public-bar"),
        brand: box("header.public-bar .public-brand"),
        brandHref: document.querySelector("header.public-bar .public-brand").getAttribute("href"),
        menu: box("header.public-bar .public-menu"),
        // The pre-production headers must be replaced, not shown twice.
        oldHeaders: document.querySelectorAll(".legacy-top, nav.site-nav").length,
      };
    });
  };

  const home = await readHeader("index.html");
  expect(home.brandHref).toBe("/");
  expect(home.oldHeaders).toBe(0);
  for (const pagePath of sharedHeaderPages.slice(1)) {
    expect(await readHeader(pagePath), pagePath).toEqual(home);
  }
});

test("personal-information forms show explicit consent and privacy policy before submission", async ({ page }) => {
  for (const pagePath of formPages) {
    await page.goto(`/${pagePath}`, { waitUntil: "domcontentloaded" });
    const form = page.locator("[data-consultation-form]");
    await expect(form).toHaveCount(1);
    await expect(form.locator('input[name="consent_privacy"][type="checkbox"][required]')).toHaveCount(1);
    await expect(form.locator('a[href*="privacy.html"], a[href^="/privacy#"]')).toHaveCount(1);
    // No bundled marketing consent: marketing opt-ins, where present, are
    // separate, optional and unchecked by default.
    await expect(form.locator('input[name="consent_marketing"]')).toHaveCount(0);
    const marketing = form.locator('input[name^="marketing_"]');
    for (const input of await marketing.all()) {
      await expect(input).not.toBeChecked();
      await expect(input).not.toHaveAttribute("required", /.*/);
    }
  }
  const courseForm = page.locator("form[data-course-apply]");
  await page.goto("/paid-class.html", { waitUntil: "domcontentloaded" });
  await expect(courseForm.locator('input[name="consent_age14"][type="checkbox"][required]')).toHaveCount(1);
  await expect(courseForm.locator('input[name="consent_optional"]:not([required])')).toHaveCount(1);
  await expect(courseForm.locator('input[name^="marketing_"]')).toHaveCount(2);
  // No public page may collect name/phone outside a consented consultation form.
  for (const pagePath of renderedPages) {
    await page.goto(`/${pagePath}`, { waitUntil: "domcontentloaded" });
    const unguarded = await page
      .locator('input[name="name"], input[name="phone"], input[name="email"], input[name="contact"]')
      .evaluateAll((inputs) => inputs.filter((input) => !input.closest("[data-consultation-form]")).length);
    expect(unguarded, pagePath).toBe(0);
    const guardedForms = page.locator("[data-consultation-form]");
    const formCount = await guardedForms.count();
    expect(formCount, pagePath).toBe(formPages.includes(pagePath) ? 1 : 0);
  }
});

test("yoonbot download link activates only from a valid release contract", async ({ page }, testInfo) => {
  const consoleErrors = captureYoonbotConsoleErrors(page);
  // Served unmocked: the committed contract file itself must activate the link.
  await page.goto("/yoonbot.html", { waitUntil: "domcontentloaded" });

  const downloadLink = page.locator("#yoonbotDownloadLink");
  await expect(downloadLink).toHaveAttribute("href", "https://arsen-ai.com/downloads/yoonbot/YoonBot-Setup-1.1.3.exe");
  await expect(downloadLink).toHaveAttribute("download", "YoonBot-Setup-1.1.3.exe");
  await expect(downloadLink).not.toHaveAttribute("aria-disabled", /.*/);
  await expect(page.locator("#yoonbotReleaseStatus")).toHaveAttribute("data-release-state", "ready");
  await expect(page.locator("#yoonbotReleaseStatus")).toHaveText("Windows 1.1.3 다운로드 · 코드서명 전 · Windows11 실사용 검증 중");
  await expect(page.locator("#yoonbotReleaseVersion")).toHaveText("1.1.3");
  await expect(page.locator("#yoonbotReleaseFile")).toHaveText("YoonBot-Setup-1.1.3.exe");
  await expect(page.locator("#yoonbotReleaseWindows")).toHaveText("Windows x64 · 최소 지원 버전 1.1.0");
  await expect(page.locator("#yoonbotReleaseSha")).toHaveText("e786b040525f8741347ef24b115546ce40e57debef08751e83a01f353018d342");
  await expect(page.locator("#yoonbotReleaseSize")).toContainText("88,169,320");
  expect(consoleErrors).toEqual([]);
  await attachYoonbotScreenshot(page, testInfo, "ready");
});

test("yoonbot purchase, license, and official download stay connected in order", async ({ page }) => {
  await mockYoonbotRelease(page, yoonbotReadyRelease);
  await page.goto("/yoonbot.html", { waitUntil: "domcontentloaded" });

  await expect(page.locator('a[href="https://apply.arsen-ai.com/frontend/yoonbot.html#order"]')).toHaveCount(3);
  const orderSteps = page.locator("#download ol li");
  await expect(orderSteps).toHaveCount(4);
  await expect(orderSteps.nth(0)).toContainText("구매");
  await expect(orderSteps.nth(0).locator('a[href="https://apply.arsen-ai.com/frontend/yoonbot.html#order"]')).toHaveCount(1);
  await expect(orderSteps.nth(1)).toContainText("라이선스 키 발급");
  await expect(orderSteps.nth(2)).toContainText("내려받아");
  await expect(orderSteps.nth(3)).toContainText("인증");
  const macDownload = page.locator("#yoonbotMacDownloadLink");
  await expect(macDownload).toHaveAttribute("aria-disabled", "true");
  await expect(macDownload).not.toHaveAttribute("href", /.*/);
  await expect(page.locator('a[href="https://apply.arsen-ai.com/api/yoonbot/manifest?platform=macos"]')).toHaveCount(1);
});

test("yoonbot download stays fail-closed while the release lookup is pending", async ({ page }) => {
  const consoleErrors = captureYoonbotConsoleErrors(page);
  await page.route(yoonbotReleaseEndpoint, () => {});
  await page.goto("/yoonbot.html", { waitUntil: "domcontentloaded" });

  const downloadLink = page.locator("#yoonbotDownloadLink");
  await expect(downloadLink).toHaveAttribute("aria-disabled", "true");
  await expect(downloadLink).not.toHaveAttribute("href", /.*/);
  await expect(page.locator("#yoonbotReleaseStatus")).toHaveAttribute("data-release-state", "loading");
  await expect(page.locator("#yoonbotReleaseMeta")).toBeHidden();
  expect(consoleErrors).toEqual([]);
});

test("yoonbot download stays fail-closed when the release is unavailable", async ({ page }, testInfo) => {
  const consoleErrors = captureYoonbotConsoleErrors(page);
  await mockYoonbotRelease(page, { download_ready: false, status: "preparing" });
  await page.goto("/yoonbot.html", { waitUntil: "domcontentloaded" });

  await expectYoonbotFailClosed(page);
  await expect(page.locator(`#download a[href="${yoonbotReleasePath}"]`)).toHaveCount(1);
  await expect(page.locator('#download a[href="/downloads/yoonbot/install-guide.html"]')).toHaveCount(1);
  await expect(page.locator('a[href="https://apply.arsen-ai.com/frontend/yoonbot.html#order"]')).toHaveCount(3);
  await expect(page.locator('main a[href="consulting.html"]')).toHaveCount(1);
  expect(consoleErrors).toEqual([]);
  await attachYoonbotScreenshot(page, testInfo, "unavailable");
});

for (const status of [401, 500]) {
  test(`yoonbot download stays fail-closed on release endpoint HTTP ${status}`, async ({ page }) => {
    const consoleErrors = captureYoonbotConsoleErrors(page);
    await mockYoonbotRelease(page, { ok: false }, status);
    await page.goto("/yoonbot.html", { waitUntil: "domcontentloaded" });

    await expectYoonbotFailClosed(page);
    expect(consoleErrors).toEqual([]);
  });
}

test("yoonbot download stays fail-closed on release endpoint network failure", async ({ page }) => {
  const consoleErrors = captureYoonbotConsoleErrors(page);
  await page.route(yoonbotReleaseEndpoint, (route) => route.abort("failed"));
  await page.goto("/yoonbot.html", { waitUntil: "domcontentloaded" });

  await expectYoonbotFailClosed(page);
  expect(consoleErrors).toEqual([]);
});

for (const [label, overrides] of yoonbotInvalidReleases) {
  test(`yoonbot download stays fail-closed on invalid contract: ${label}`, async ({ page }) => {
    const consoleErrors = captureYoonbotConsoleErrors(page);
    await mockYoonbotRelease(page, { ...yoonbotReadyRelease, ...overrides });
    await page.goto("/yoonbot.html", { waitUntil: "domcontentloaded" });

    await expectYoonbotFailClosed(page);
    expect(consoleErrors).toEqual([]);
  });
}

test("_headers applies exactly the agreed security headers to every path", () => {
  const headersSource = fs.readFileSync(path.resolve(rootDir, "_headers"), "utf8");
  const lines = headersSource.split("\n").filter((line) => line.trim() !== "");
  expect(lines[0]).toBe("/*");
  expect(lines.slice(1).map((line) => line.trim())).toEqual([
    "X-Content-Type-Options: nosniff",
    "X-Frame-Options: DENY",
    "Referrer-Policy: strict-origin-when-cross-origin",
    "Permissions-Policy: camera=(), microphone=(), geolocation=()",
    "Strict-Transport-Security: max-age=31536000",
  ]);
  // HSTS stays conservative until subdomain coverage is reviewed.
  expect(headersSource).not.toContain("includeSubDomains");
  expect(headersSource).not.toContain("preload");
});

test("homepage visual smoke attaches a viewport snapshot", async ({ page }, testInfo) => {
  await page.goto("/index.html", { waitUntil: "domcontentloaded" });
  await expect(page.locator("main")).toBeVisible();

  const screenshotPath = testInfo.outputPath(`homepage-${testInfo.project.name}.png`);
  await page.screenshot({ path: screenshotPath, fullPage: false });
  await testInfo.attach("homepage-viewport", {
    path: screenshotPath,
    contentType: "image/png",
  });
});
