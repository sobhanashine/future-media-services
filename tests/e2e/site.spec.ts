import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("Persian and English home experiences are reachable", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "fa");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("وب‌سایت و مدیریت اینستاگرام");
  await expect(page.getByRole("link", { name: "بازدید از سایت — سیمون فود" }))
    .toHaveAttribute("href", "https://simonefood.ir");
  for (const selector of [".site-header__inner .brand-mark", ".footer-brand"]) {
    const logo = page.locator(selector).locator("img");
    await expect(logo).toHaveAttribute("src", "/images/fms-logo.svg");
    await expect(logo).toHaveJSProperty("naturalWidth", 500);
  }

  await page.getByRole("link", { name: "Switch to English" }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("design & Instagram management");
});

test("mobile navigation fills the viewport, traps focus and opens standalone pages", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "بازکردن منو" });
  await expect(page.locator("a.header-cta")).toHaveAttribute("href", "tel:+989116004866");
  const menu = page.getByRole("navigation", { name: "پیمایش موبایل" });
  await toggle.click();
  const sheet = page.getByRole("dialog", { name: "پیمایش موبایل" });
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole("button", { name: "بستن منو" })).toBeFocused();
  await expect(sheet.getByRole("link", { name: "تماس تلفنی" })).toHaveAttribute("href", "tel:+989116004866");
  await expect.poll(() => sheet.evaluate(el => ({ width: el.clientWidth, height: el.clientHeight }))).toEqual({ width: 390, height: 844 });
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press("Tab");
    expect(await sheet.evaluate(el => el.contains(document.activeElement))).toBe(true);
  }
  const expectedLinks = { "خدمات": "/services", "بلاگ": "/blog", "درباره ما": "/about", "تماس": "/contact", "تعرفه‌ها": "/pricing" };
  for (const [name, href] of Object.entries(expectedLinks)) await expect(menu.getByRole("link", { name, exact: true })).toHaveAttribute("href", href);
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await menu.getByRole("link", { name: "نمونه‌کارها" }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(sheet).toBeHidden();
  await expect(page.getByRole("heading", {level: 1})).toBeVisible();
});

test("mobile menu transitions in both directions and keeps keyboard focus visible on the logo", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "بازکردن منو" });
  const sheet = page.locator("#mobile-menu");
  const close = sheet.getByRole("button", { name: "بستن منو" });
  const brand = sheet.getByRole("link", { name: /صفحهٔ اصلی فیوچر مدیا/ });

  await sheet.evaluate(menu => {
    menu.addEventListener("transitionrun", event => {
      if (event.target !== menu || (event as TransitionEvent).propertyName !== "opacity") return;
      menu.setAttribute(menu.hasAttribute("data-visible") ? "data-motion-open" : "data-motion-close", "");
    });
  });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(close).toBeFocused();
  await expect(brand).not.toBeFocused();
  await expect(sheet).toHaveAttribute("data-motion-open", "");
  await page.keyboard.press("Shift+Tab");
  await expect(brand).toBeFocused();
  await expect(brand.locator("img")).toHaveJSProperty("naturalHeight", 306);
  await expect(brand).toHaveCSS("outline-style", "solid");
  await expect(sheet).toHaveCSS("opacity", "1");

  await close.click();
  await expect(sheet).toHaveAttribute("data-motion-close", "");
  await expect(sheet).toBeHidden();
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await toggle.click();
  await expect(close).toBeFocused();
  expect(await sheet.evaluate(menu => menu.getAnimations().length)).toBe(0);
  await close.click();
  await expect(sheet).toBeHidden();
  await expect(page.locator("body")).not.toHaveAttribute("data-menu-open", "true");
});

test("home and contact pages offer the contact method for the current language", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator(".site-footer");

  const phone = page.getByRole("main").getByRole("link", { name: "تماس با فیوچر مدیا" });
  await expect(page.locator("body")).not.toContainText("0911 600 4866");
  await expect(page.getByRole("button", { name: "کپی شماره" })).toHaveCount(0);
  await expect(footer.locator('a[href^="tel:"]')).toHaveCount(0);
  await expect(footer.getByRole("link", { name: "تماس", exact: true })).toHaveAttribute("href", "/contact");
  const contactForm = page.locator('form[action="/api/contact"]');
  await expect(phone).toHaveAttribute("href", "tel:+989116004866");
  await expect(contactForm).toHaveCount(0);
  await expect(footer.getByRole("link", { name: /اینستاگرام Future Media Services/ })).toHaveAttribute("href", "https://www.instagram.com/future.m.services/");
  await expect(footer.getByRole("link", { name: "همه خدمات" })).toHaveAttribute("href", "/services");
  await expect(footer.getByRole("link", { name: "نمونه‌کارها" })).toHaveAttribute("href", "/work");
  await expect(page.locator("a.header-cta")).toHaveAttribute("href", "tel:+989116004866");
  await footer.getByRole("link", { name: "تماس", exact: true }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await phone.scrollIntoViewIfNeeded();
  await expect(phone).toBeInViewport();
  await expect(phone).toHaveAttribute("href", "tel:+989116004866");
  await expect(page.locator("body")).not.toContainText("0911 600 4866");
  await expect(page.getByRole("button", { name: "کپی شماره" })).toHaveCount(0);
  await expect(contactForm).toHaveCount(0);

  for (const locale of ["en", "it"]) {
    await page.goto(`/${locale}`);
    await expect(contactForm.locator('[name="locale"]')).toHaveValue(locale);
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
    await page.locator(".header-cta").click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/contact#message$`));
    await expect(contactForm.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  }
});

test("the FMS logo fits the header at phone, tablet and desktop breakpoints in every language", async ({ page }) => {
  const logo = page.locator(".site-header__inner .brand-logo");
  for (const path of ["/", "/en", "/it"]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 375, 390, 768, 809, 810, 1024, 1081, 1440, 1920, 390]) {
      await page.setViewportSize({ width, height: 900 });
      const initialWidth = await logo.evaluate(el => el.getBoundingClientRect().width);
      await expect(logo).toHaveJSProperty("naturalHeight", width < 810 ? 306 : 345);
      const bounds = await logo.evaluate((image: HTMLImageElement) => {
        const header = image.closest(".site-header__inner")!;
        const frame = header.getBoundingClientRect();
        const rect = image.getBoundingClientRect();
        const nav = header.querySelector<HTMLElement>(".desktop-nav")!;
        const next = nav.offsetWidth ? nav : header.querySelector(".header-actions")!;
        const adjacent = next.getBoundingClientRect();
        return {
          gap: Math.max(adjacent.left - rect.right, rect.left - adjacent.right),
          padding: Math.min(rect.top - frame.top, frame.bottom - rect.bottom),
          width: rect.width,
          height: rect.height,
          distortion: Math.abs(rect.width - rect.height * image.naturalWidth / image.naturalHeight),
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        };
      });
      expect(bounds.gap).toBeGreaterThanOrEqual(12);
      expect(bounds.padding).toBeGreaterThanOrEqual(8);
      expect(bounds.width).toBeCloseTo(initialWidth, 1);
      expect(bounds.height).toBeGreaterThanOrEqual(44);
      expect(bounds.distortion).toBeLessThan(1);
      expect(bounds.overflow).toBeLessThanOrEqual(0);
    }
  }
});

test("tablet navigation leaves space between the wordmark, menu and contact", async ({ page }) => {
  for (const path of ["/", "/en", "/it"]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    for (const width of [810, 900, 1024]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.fonts.ready);
      const gap = await page.locator(".site-header__inner").evaluate(header => {
        const bounds = Array.from(header.querySelectorAll(".brand-mark, .desktop-nav a, .header-actions a"))
          .map(link => link.getBoundingClientRect())
          .sort((a,b) => a.left - b.left);
        return Math.min(...bounds.slice(1).map((rect,i) => rect.left - bounds[i].right));
      });
      expect(gap).toBeGreaterThan(4);
    }
  }
});

test("each featured project has a working detail link, a live destination and loaded artwork", async ({ page }) => {
  await page.goto("/");
  const ofoq = page.locator('[data-project="ofoq"]');
  await ofoq.scrollIntoViewIfNeeded();
  await expect(ofoq.getByRole("link", { name: "بازدید از سایت — افق" })).toHaveAttribute("href", "https://ofoqbuild.com");
  await expect(ofoq.getByRole("link", { name: "جزئیات پروژه — افق" })).toHaveAttribute("href", "/work/ofoq");
  const capture = ofoq.locator("img").last();
  await expect.poll(() => capture.evaluate((im: HTMLImageElement) => im.naturalWidth)).toBeGreaterThan(0);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en", { waitUntil: "domcontentloaded" });
  const simone = page.locator('[data-project="simone-food"]');
  await expect(simone.getByRole("link", { name: "Visit site — Simone Food" })).toHaveAttribute("href", "https://simonefood.ir");
  await simone.getByRole("link", { name: "Project details — Simone Food" }).click();
  await expect(page).toHaveURL(/\/en\/work\/simone-food$/);
});

test("the client marks and footer social logos link to their own websites", async ({ page }) => {
  await page.goto("/");
  const brands = page.getByRole("group", { name: "برندهایی که با آن‌ها کار کرده‌ایم" });
  const destinations = {
    OFOQ: "https://ofoqbuild.com",
    ERMETES: "https://www.ermetes.it/",
    "Simone Food": "https://simonefood.ir",
    "Nafis Teb": "https://nafis-teb.ir",
    Karats: "https://karatsdiamond.shop",
  };
  await expect(brands.getByRole("link")).toHaveCount(5);
  for (const [name, href] of Object.entries(destinations)) {
    const mark = brands.getByRole("link", { name, exact: true });
    await expect(mark).toHaveAttribute("href", href);
    await expect(mark).toHaveAttribute("target", "_blank");
  }
  const social = page.locator(".site-footer__social");
  await expect(social.getByRole("link")).toHaveCount(3);
  for (const href of ["https://www.instagram.com/future.m.services/", "https://www.youtube.com/@FutureMediaServices", "https://www.aparat.com/FutureMediaServices"]) {
    const link = social.locator(`a[href="${href}"]`);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link.locator("svg path")).toBeVisible();
  }
});

test("featured work has a horizontal swipe rail on phones and tablets in each locale", async ({ page }) => {
  for (const prefix of ["", "/en", "/it"]) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(prefix || "/");
    const cards = page.locator("#work article[data-project]");
    const rail = cards.first().locator("..");
    for (const width of [320, 390, 768, 1120]) {
      await page.setViewportSize({ width, height: 844 });
      await expect(rail).toHaveCSS("scroll-snap-type", "x mandatory");
      expect(await rail.evaluate(element => element.scrollWidth > element.clientWidth)).toBe(true);
      await cards.last().scrollIntoViewIfNeeded();
      await expect.poll(() => rail.evaluate(element => Math.abs(element.scrollLeft))).toBeGreaterThan(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
    for (const width of [1121, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await expect(rail).toHaveCSS("scroll-snap-type", "none");
      expect(await rail.evaluate(element => element.scrollWidth)).toBe(await rail.evaluate(element => element.clientWidth));
    }
  }
});

test("featured websites use real laptop and mobile screenshots with interruptible motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const prefix of ["", "/en", "/it"]) {
    await page.goto(prefix || "/");
    const cards = page.locator("#work article[data-project]");
    await expect(cards).toHaveCount(3);
    for (const slug of ["ofoq", "simone-food", "ermetes"]) {
      const card = page.locator(`#work article[data-project="${slug}"]`);
      await card.scrollIntoViewIfNeeded();
      for (const device of ["desktop", "mobile"]) {
        const image = card.locator(`[data-work-device="${device}"] img`);
        await expect(image).toBeVisible();
        await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
        expect(decodeURIComponent(await image.getAttribute("src") ?? "")).toContain(`/projects/${slug}-${device}.webp`);
      }
    }
    const first = cards.first();
    await first.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
    const laptop = first.locator('[data-work-device="desktop"]');
    const phone = first.locator('[data-work-device="mobile"]');
    const restingLaptop = await laptop.evaluate(element => getComputedStyle(element).transform);
    const restingPhone = await phone.evaluate(element => getComputedStyle(element).transform);
    await first.hover();
    await expect.poll(() => laptop.evaluate(element => getComputedStyle(element).transform)).not.toBe(restingLaptop);
    await expect.poll(() => phone.evaluate(element => getComputedStyle(element).transform)).not.toBe(restingPhone);
    await page.mouse.move(0, 0);
    await expect.poll(() => laptop.evaluate(element => getComputedStyle(element).transform)).toBe(restingLaptop);
    await expect.poll(() => phone.evaluate(element => getComputedStyle(element).transform)).toBe(restingPhone);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  const card = page.locator("#work article[data-project]").first();
  await card.scrollIntoViewIfNeeded();
  const device = card.locator('[data-work-device="mobile"]');
  const restingTransform = await device.evaluate(element => getComputedStyle(element).transform);
  await card.hover();
  await expect(device).toHaveCSS("transform", restingTransform);
  expect(await card.evaluate(element => element.getAnimations({ subtree: true }).length)).toBe(0);
});

test("website service exposes three plans and links to email enquiries", async ({ page }) => {
  await page.goto("/en/services");
  await page.locator(".service-list").getByRole("link", { name: /Website design & development/ }).click();
  await expect(page).toHaveURL(/\/en\/services\/web-development/);
  const websiteHero = page.locator(".service-detail__hero-media img");
  await expect(websiteHero).toBeVisible();
  await expect(websiteHero).toHaveJSProperty("complete", true);
  expect(decodeURIComponent(await websiteHero.getAttribute("src") ?? "")).toContain("web-development-hero.webp");
  await expect(page.locator(".pricing-plan")).toHaveCount(3);
  await expect(page.getByRole("heading", { name: "Personal" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Corporate" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Commerce", exact: true })).toBeVisible();
  await expect(page.locator(".pricing-plan__cta").first()).toHaveAttribute("href", "/en/contact#message");
});

test("Instagram management stays local and exposes all three monthly plans", async ({ page }) => {
  await page.goto("/services");
  const instagramService = page.locator(".service-list").getByRole("link", { name: /مدیریت و تولید محتوای اینستاگرام/ });
  await expect(instagramService).toHaveAttribute("href", "/services/instagram-management");
  await instagramService.click();
  await expect(page).toHaveURL(/\/services\/instagram-management$/);
  await expect(page.locator(".service-detail__body")).toHaveCount(0);
  await expect(page.locator(".service-detail__hero + #instagram-portfolio")).toBeVisible();
  await expect(page.locator(".pricing-plan")).toHaveCount(3);
  await expect(page.getByRole("heading", { name: "برنزی", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "نقره‌ای", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "طلایی", exact: true })).toBeVisible();
  await expect(page.locator(".pricing-plan__price strong")).toHaveText(["۱۱٫۹", "۱۶٫۴", "۲۳٫۸"]);
  await expect(page.locator(".pricing-plan__price del")).toHaveCount(0);
  await expect(page.locator('.service-detail__hero a[href="#service-pricing-title"]')).toBeVisible();
  const service = (await page.locator('script[type="application/ld+json"]').allTextContents())
    .map(text => JSON.parse(text))
    .find(data => data["@type"] === "Service");
  const offers = service.offers as { priceSpecification: { price: number } }[];
  expect(offers.map(offer => offer.priceSpecification.price)).toEqual([119_000_000, 164_000_000, 238_000_000]);
  for (const offer of offers) expect(offer).not.toHaveProperty("priceValidUntil");
  await expect(page.getByText("خدمات مشترک در هر سه پلن")).toBeVisible();
  await expect(page.locator(".shared-plan-features").getByText("تولید ویدیو با هوش مصنوعی")).toBeVisible();
  await expect(page.locator('a[href*="faratar.agency"]')).toHaveCount(0);
});

test("each service consultation card offers direct localized contact and fits narrow and wide screens", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [prefix, label, href] of [
    ["", "تماس برای مشاوره", "tel:+989116004866"],
    ["/en", "Email us", "/en/contact#message"],
    ["/it", "Scrivici", "/it/contact#message"],
  ]) {
    for (const slug of ["web-development", "instagram-management", "smart-support"]) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`${prefix}/services/${slug}`);
      const card = page.locator(".service-detail__cta");
      await expect(card).toHaveCount(1);
      await expect(card.getByRole("heading", { level: 2 })).toBeVisible();
      await expect(card.locator("p")).not.toBeEmpty();
      await expect(card.getByRole("link")).toHaveCount(1);
      const contact = card.getByRole("link", { name: label, exact: true });
      await expect(contact).toHaveAttribute("href", href);
      const illustration = card.locator('div[aria-hidden="true"] > svg');
      await expect(illustration).toBeVisible();

      for (const width of [1440, 390, 320]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(contact).toBeVisible();
        const layout = await card.evaluate(element => {
          const bounds = element.getBoundingClientRect();
          const action = element.querySelector("a")!.getBoundingClientRect();
          const content = element.querySelector("h2")!.parentElement!;
          return {
            fitsViewport: bounds.left >= 0 && bounds.right <= document.documentElement.clientWidth,
            contentFits: content.scrollWidth <= content.clientWidth + 1,
            actionFits: action.left >= bounds.left && action.right <= bounds.right,
            actionHeight: action.height,
            actionWidth: action.width,
            contentWidth: content.clientWidth,
          };
        });
        expect(layout.fitsViewport && layout.contentFits && layout.actionFits).toBe(true);
        expect(layout.actionHeight).toBeGreaterThanOrEqual(44);
        if (width <= 600) {
          await expect(illustration).toBeHidden();
          expect(layout.actionWidth).toBeGreaterThanOrEqual(layout.contentWidth - 1);
        }
      }
    }
  }
});

test("Instagram portfolio has its own service gallery with real profile captures", async ({ page }) => {
  const handles = ["noora.skinhouse", "pooyanwood", "thermowood.sirjan", "ekrami_yadaki", "wood_pelact", "pettopofficial"];

  for (const prefix of ["", "/en", "/it"]) {
    await page.goto(`${prefix}/work`);
    await expect(page.locator("[data-instagram-project]")).toHaveCount(0);
    const instagramWork = page.locator(`a[href="${prefix}/services/instagram-management#instagram-portfolio"]`);
    await expect(instagramWork).toHaveCount(1);
    await instagramWork.click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/services/instagram-management#instagram-portfolio$`));

    const portfolio = page.locator("#instagram-portfolio");
    await expect(page.locator(".service-detail__hero + #instagram-portfolio")).toHaveCount(1);
    await expect(page.locator(".service-detail__body")).toHaveCount(0);
    await expect(portfolio.locator("[data-instagram-project]")).toHaveCount(handles.length);
    await expect(portfolio.locator(".project-card")).toHaveCount(0);
    for (const handle of handles) {
      const card = portfolio.locator(`[data-instagram-project="${handle}"]`);
      await expect(card.locator(`a[href="https://www.instagram.com/${handle}/"]`)).toHaveCount(1);
      const capture = card.locator('img[src*="-profile.webp"]');
      await capture.scrollIntoViewIfNeeded();
      await expect.poll(() => capture.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    }

    const archive = portfolio.locator("details");
    await archive.locator("summary").click();
    await expect(archive).toHaveAttribute("open", "");
    await expect(archive.locator("li")).toHaveCount(30);

    await page.goto(`${prefix}/services/web-development`);
    await expect(page.locator("#instagram-portfolio")).toHaveCount(0);
  }
});

test("Instagram portfolio keeps phone mockups large enough across responsive breakpoints", async ({ page }) => {
  await page.goto("/services/instagram-management#instagram-portfolio");
  const portfolio = page.locator("#instagram-portfolio");
  const phones = portfolio.locator("[data-instagram-phone]");
  await expect(phones).toHaveCount(6);
  await portfolio.locator("details > summary").click();

  const breakpoints = [
    { width: 320, columns: 1 },
    { width: 390, columns: 1 },
    { width: 700, columns: 1 },
    { width: 701, columns: 2 },
    { width: 768, columns: 2 },
    { width: 1024, columns: 2 },
    { width: 1120, columns: 2 },
    { width: 1121, columns: 3 },
    { width: 1440, columns: 3 },
  ];

  for (const { width, columns } of breakpoints) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await portfolio.evaluate(section => {
      const cards = Array.from(section.querySelectorAll<HTMLElement>("[data-instagram-project]"));
      const phoneFrames = Array.from(section.querySelectorAll<HTMLElement>("[data-instagram-phone]"));
      const firstRow = cards.filter(card => Math.abs(card.offsetTop - cards[0].offsetTop) < 2);
      return {
        columns: firstRow.length,
        minimumPhoneWidth: Math.min(...phoneFrames.map(phone => phone.offsetWidth)),
        sectionOverflow: section.scrollWidth > section.clientWidth + 1,
        pageOverflow: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    expect(layout.columns).toBe(columns);
    expect(layout.minimumPhoneWidth).toBeGreaterThanOrEqual(170);
    expect(layout.sectionOverflow).toBe(false);
    expect(layout.pageOverflow).toBe(false);
  }
});

test("the landing shows all nine plan options and links to the regular Instagram prices", async ({ page }) => {
  await page.goto("/");
  const website = page.locator('#pricing a[data-service="web-development"]');
  const instagram = page.locator('#pricing a[data-service="instagram-management"]');
  const support = page.locator('#pricing a[data-service="smart-support"]');
  await expect(support.locator("li strong")).toHaveText(["۳٬۰۰۰٬۰۰۰", "۵٬۵۰۰٬۰۰۰", "۸٬۲۵۰٬۰۰۰"]);
  await expect(support.locator("[data-three-month-offer] bdi")).toHaveText(["۷٬۸۰۰٬۰۰۰", "۱۲٬۳۰۰٬۰۰۰", "۱۸٬۴۵۰٬۰۰۰"]);
  await expect(support).toHaveAttribute("href", "/services/smart-support#service-pricing-title");
  await expect(website.locator("li strong")).toHaveText(["۴۵", "۸۵", "۱۶۵"]);
  await expect(instagram.locator("li strong")).toHaveText(["۱۱٫۹", "۱۶٫۴", "۲۳٫۸"]);
  await expect(website).toHaveAttribute("href", "/services/web-development#service-pricing-title");
  await expect(instagram).toHaveAttribute("href", "/services/instagram-management#service-pricing-title");
  await expect(instagram.locator("del")).toHaveCount(0);
  await instagram.click();
  await expect(page).toHaveURL(/\/services\/instagram-management#service-pricing-title$/);
  await expect(page.locator(".pricing-plan__price strong")).toHaveText(["۱۱٫۹", "۱۶٫۴", "۲۳٫۸"]);
});

test("mobile website pricing plans use a readable horizontal snap rail", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const path of ["/services/web-development", "/en/services/web-development"]) {
    await page.goto(path);
    await expect(page.locator(".pricing-plans__hint")).toBeVisible();
    const rail = page.locator(".pricing-plans");
    const metrics = await rail.evaluate((element) => {
      const firstCard = element.querySelector(".pricing-plan")?.getBoundingClientRect();
      const styles = getComputedStyle(element);
      return {
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
        firstCardWidth: firstCard?.width ?? 0,
        overflowX: styles.overflowX,
        scrollSnapType: styles.scrollSnapType,
      };
    });

    expect(metrics.scrollWidth).toBeGreaterThan(metrics.clientWidth);
    expect(metrics.firstCardWidth).toBeLessThan(metrics.clientWidth);
    expect(metrics.firstCardWidth).toBeGreaterThan(metrics.clientWidth * 0.8);
    expect(metrics.overflowX).toBe("auto");
    expect(metrics.scrollSnapType).toContain("mandatory");

    await rail.evaluate((element) => {
      const amount = element.clientWidth;
      element.scrollLeft = getComputedStyle(element).direction === "rtl" ? -amount : amount;
    });
    await page.waitForTimeout(100);
    expect(Math.abs(await rail.evaluate((element) => element.scrollLeft))).toBeGreaterThan(0);
  }
});

test("Instagram plans stack in reading order on mobile and share a row on desktop", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const locale of ["fa", "en"]) {
    const prefix = locale === "fa" ? "" : "/en";
    const names = locale === "fa" ? ["برنزی", "نقره‌ای", "طلایی"] : ["Bronze", "Silver", "Gold"];
    await page.goto(`${prefix}/services/instagram-management#service-pricing-title`);
    const plans = page.locator(".pricing-plans");
    const cards = plans.getByRole("article");
    await expect(cards.getByRole("heading")).toHaveText(names);
    await expect(page.locator(".pricing-plans__hint")).toHaveCount(0);

    for (const width of [320, 390, 768]) {
      await page.setViewportSize({ width, height: 844 });
      const layout = await plans.evaluate(group => ({
        width: group.clientWidth,
        scrollWidth: group.scrollWidth,
        cards: Array.from(group.children, card => {
          const { left, right, top, bottom, width } = card.getBoundingClientRect();
          return { left, right, top, bottom, width };
        }),
      }));
      expect(layout.scrollWidth).toBe(layout.width);
      for (const [index, card] of layout.cards.entries()) {
        expect(Math.abs(card.width - layout.width)).toBeLessThan(1);
        expect(card.left).toBeGreaterThanOrEqual(0);
        expect(card.right).toBeLessThanOrEqual(width);
        if (index > 0) expect(card.top).toBeGreaterThan(layout.cards[index - 1].bottom);
      }
    }

    await page.setViewportSize({ width: 1440, height: 900 });
    const tops = await cards.evaluateAll(items => items.map(card => card.getBoundingClientRect().top));
    expect(new Set(tops).size).toBe(1);
  }
});

test("all three mobile service choices lead to details and pricing", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const services = page.locator("#services");
  await expect(services.getByRole("link")).toHaveCount(3);
  await expect(services.getByRole("link", { name: /پشتیبانی هوشمند در تمامی پلتفرم‌ها/ })).toHaveAttribute("href", "/services/smart-support");
  await expect(services.getByRole("link", { name: /طراحی وب‌سایت/ })).toHaveAttribute("href", "/services/web-development");
  await services.getByRole("link", { name: /مدیریت و تولید محتوای اینستاگرام/ }).click();
  await expect(page).toHaveURL(/\/services\/instagram-management$/);
  await expect(page.locator(".pricing-plan")).toHaveCount(3);
});

test("key pages have no serious accessibility violations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", "/en", "/contact", "/en/services", "/services/instagram-management", "/services/smart-support", "/pricing", "/it/pricing", "/en/services/instagram-management/posts-and-stories", "/en/work", "/en/work/ofoq"]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.filter((item) => ["critical", "serious"].includes(item.impact ?? ""))).toEqual([]);
  }
});

test("the landing offer, portfolio and contact are available without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("وب‌سایت و مدیریت اینستاگرام");
    const hero = page.getByRole("region", { name: /طراحی وب‌سایت و مدیریت اینستاگرام/ });
    await expect(hero.getByRole("link", { name: "تماس تلفنی" })).toHaveAttribute("href", "tel:+989116004866");
    await expect(page.locator('#contact a[href="tel:+989116004866"]')).toBeVisible();
    await expect(page.getByRole("link", { name: "جزئیات پروژه — سیمون فود" })).toHaveAttribute("href", "/work/simone-food");
    await hero.getByRole("link", { name: "مشاهده همه خدمات" }).click();
    await expect(page).toHaveURL(/\/services$/);
    await expect(page.getByRole("heading", {level: 1})).toBeInViewport();
    await expect(page.locator('.service-list a[href="/services/web-development"]')).toBeVisible();
    await expect(page.locator('.service-list a[href="/services/instagram-management"]')).toBeVisible();
    await page.locator(".desktop-nav").getByRole("link", { name: "تعرفه‌ها" }).click();
    await expect(page).toHaveURL(/\/pricing$/);
    const instagram = page.locator('label:has(input[name="finder-service"][value="instagram-management"])');
    await instagram.click();
    await expect(page.locator("#finder-instagram-management article:visible")).toHaveCount(3);
    await expect(page.locator("#finder-instagram-management article:visible").first()).toContainText("در ماه");
    await page.locator('input[name="finder-service"][value="smart-support"]').check();
    await expect(page.locator("#finder-smart-support article:visible")).toHaveCount(3);
    await page.getByRole("navigation", { name: "پیمایش پایین صفحه" }).getByRole("link", { name: "سوالات متداول" }).click();
    await expect(page).toHaveURL(/\/faq$/);
    const answer = page.locator("details").first();
    await expect(answer.locator("p")).toBeVisible();
    await answer.locator("summary").click();
    await expect(answer.locator("p")).toBeHidden();
    await answer.locator("summary").click();
    await expect(answer.locator("p")).toBeVisible();
  } finally {
    await context.close();
  }
});

for (const locale of ["fa", "en"] as const) {
  test(`all nine plans show their own deliverables and destinations in ${locale}`, async ({ page }) => {
    const prefix = locale === "en" ? "/en" : "";
    await page.goto(`${prefix}/pricing`);
    const pricing = page.locator("#pricing");
    const prices = locale === "fa"
      ? [["۴۵", "۸۵", "۱۶۵"], ["۱۱٫۹", "۱۶٫۴", "۲۳٫۸"], ["۳٬۰۰۰٬۰۰۰", "۵٬۵۰۰٬۰۰۰", "۸٬۲۵۰٬۰۰۰"]]
      : [["45M", "85M", "165M"], ["11.9M", "16.4M", "23.8M"], ["3,000,000", "5,500,000", "8,250,000"]];
    for (const [index, service] of ["web-development", "instagram-management", "smart-support"].entries()) {
      await pricing.locator(`input[name="finder-service"][value="${service}"]`).check();
      const panel = pricing.locator(`#finder-${service}`);
      const articles = panel.getByRole("article");
      await expect(pricing.getByRole("article")).toHaveCount(prices[index].length);
      await expect(articles.locator("strong bdi")).toHaveText(prices[index]);
      if (service === "smart-support") {
        await expect(articles.locator("[data-three-month-offer] bdi")).toHaveText(locale === "fa" ? ["۷٬۸۰۰٬۰۰۰", "۱۲٬۳۰۰٬۰۰۰", "۱۸٬۴۵۰٬۰۰۰"] : ["7,800,000", "12,300,000", "18,450,000"]);
        await expect(articles.locator("[data-price-on-request]")).toHaveCount(0);
      }
      for (let tier = 0; tier < prices[index].length; tier++) {
        const article = articles.nth(tier);
        await expect(article.getByRole("heading", { level: 2 })).toBeVisible();
        expect(await article.getByRole("listitem").count()).toBeGreaterThan(0);
        await article.locator("summary").click();
        await expect(article.locator("details p").first()).toBeVisible();
        await expect(article.getByRole("link")).toHaveAttribute("href", locale === "fa" ? "tel:+989116004866" : `${prefix}/contact#message`);
      }
      await expect(panel.locator(`a[href="${prefix}/services/${service}#service-pricing-title"]`)).toBeVisible();
      if (service === "instagram-management") {
        await expect(panel.locator("article del")).toHaveCount(0);
        await panel.locator("details:has(ul) summary").click();
        const sharedFeatures = panel.locator("details ul li");
        await expect(sharedFeatures).toHaveCount(16);
        await expect(sharedFeatures).toContainText([locale === "fa" ? "تولید ویدیو با هوش مصنوعی" : "AI video production"]);
      }
    }
  });
}

test("pricing opens the linked service on direct visits, article navigation and history", async ({ page }) => {
  const supportPanel = page.locator("#finder-smart-support");
  const instagramPanel = page.locator("#finder-instagram-management");
  const websitePanel = page.locator("#finder-web-development");

  await page.goto("/pricing#finder-smart-support");
  await expect(supportPanel.locator("article:visible")).toHaveCount(3);
  await expect(websitePanel).toBeHidden();
  await page.goto("/pricing#finder-instagram-management");
  await expect(instagramPanel.locator("article:visible")).toHaveCount(3);
  await page.goBack();
  await expect(supportPanel.locator("article:visible")).toHaveCount(3);
  await page.goto("/pricing#website-budget");
  await expect(websitePanel).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/blog/instagram-management-monthly-report");
  await page.getByRole("link", { name: "مقایسهٔ پلن‌های ادمینی در صفحهٔ تعرفه‌ها" }).click();
  await expect(page).toHaveURL(/\/pricing#finder-instagram-management$/);
  await expect(instagramPanel.locator("article:visible")).toHaveCount(3);
  await expect(instagramPanel.locator('a[href="tel:+989116004866"]')).toHaveCount(3);
  await expect(instagramPanel.locator('a[href="/services/instagram-management#service-pricing-title"]')).toBeVisible();

  await page.goto("/blog/smart-support-instagram-reply-volume");
  await page.locator('a[href="/pricing#finder-smart-support"]').click();
  await expect(page).toHaveURL(/\/pricing#finder-smart-support$/);
  await expect(supportPanel.locator("article:visible")).toHaveCount(3);
  await expect(supportPanel.locator('a[href="tel:+989116004866"]')).toHaveCount(3);
});

test("pricing stays usable at narrow widths and switches by keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/pricing");
  const services = page.locator('input[name="finder-service"]');
  await services.first().focus();
  await page.keyboard.press("ArrowLeft");
  await expect(services.nth(1)).toBeChecked();
  await page.keyboard.press("ArrowLeft");
  await expect(services.nth(2)).toBeChecked();
  const plans = page.locator("#finder-smart-support article");
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 840 });
    const dimensions = await plans.evaluateAll(items => items.map(element => {
      const { left, right, top } = element.getBoundingClientRect();
      return { left, right, top };
    }));
    expect(dimensions.every(plan => plan.left >= 0 && plan.right <= width)).toBe(true);
    expect(new Set(dimensions.map(plan => plan.top)).size).toBe(width < 810 ? 3 : 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

test("support service distinguishes reply limits, team sizes and monthly charges", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/services");
  await page.locator('.service-list a[href="/services/smart-support"]').click();
  await expect(page).toHaveURL(/\/services\/smart-support$/);
  await page.locator('a[href="#service-pricing-title"]').click();
  const plans = page.locator('section[aria-labelledby="service-pricing-title"] article');
  await expect(page.locator('section[aria-labelledby="service-pricing-title"] .pricing-disclaimer')).toHaveCount(0);
  await expect(plans.locator("h3")).toHaveText(["پایه", "رشد", "حرفه‌ای"]);
  await expect(plans.locator("strong bdi")).toHaveText(["۳٬۰۰۰٬۰۰۰", "۵٬۵۰۰٬۰۰۰", "۸٬۲۵۰٬۰۰۰"]);
  await expect(plans.locator("[data-three-month-offer] bdi")).toHaveText(["۷٬۸۰۰٬۰۰۰", "۱۲٬۳۰۰٬۰۰۰", "۱۸٬۴۵۰٬۰۰۰"]);
  await expect(plans.first()).toContainText("۵۰۰ پاسخ");
  await expect(plans.nth(1)).toContainText("۲ همکار");
  await expect(plans.nth(2)).toContainText("۵ همکار");
  await expect(plans.nth(2)).toContainText("پیشنهاد ما");
  await expect(plans.locator('a[href="tel:+989116004866"]')).toHaveCount(3);
  await expect(plans.getByRole("link", { name: /تماس تلفنی/ })).toHaveCount(3);
  await expect(plans.getByRole("link", { name: /درخواست آزمایش/ })).toHaveCount(0);
  await expect(plans.getByRole("link", { name: /درخواست شروع رایگان/ })).toHaveCount(0);
  const service = (await page.locator('script[type="application/ld+json"]').allTextContents())
    .map(text => JSON.parse(text))
    .find(data => data["@type"] === "Service");
  const offers = service.offers as { name: string; priceSpecification: { price: number; referenceQuantity: { value: number } } }[];
  expect(offers.map(offer => [offer.priceSpecification.price, offer.priceSpecification.referenceQuantity.value]))
    .toEqual([[30_000_000, 1], [78_000_000, 3], [55_000_000, 1], [123_000_000, 3], [82_500_000, 1], [184_500_000, 3]]);
  expect(offers.map(offer => offer.name)).toContain("حرفه‌ای");
});

test("the support pricing preview uses readable full-width rows on small screens", async ({ page }) => {
  for (const [prefix, monthlyUnit] of [["", "تومان در ماه"], ["/en", "toman per month"], ["/it", "toman al mese"]]) {
    await page.setViewportSize({ width: 320, height: 840 });
    await page.goto(prefix || "/");
    const rows = page.locator('#pricing a[data-service="smart-support"] li');
    await expect(rows).toHaveCount(3);
    await expect(rows.locator('p[class*="supportMonthly"] > span')).toHaveText([monthlyUnit, monthlyUnit, monthlyUnit]);
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 840 });
      const bounds = await rows.evaluateAll(items => items.map(element => ({
        top: (element as HTMLElement).offsetTop,
        fits: element.scrollWidth <= element.clientWidth + 1,
      })));
      expect(bounds.every(row => row.fits)).toBe(true);
      expect(new Set(bounds.map(row => row.top)).size).toBe(width < 810 ? 3 : 1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  }
});

test("reduced motion keeps landing imagery static and the work accessible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Visit site — Simone Food" })).toBeVisible();
  expect(await page.locator("#top").evaluate(root => root.getAnimations({ subtree: true }).length)).toBe(0);
});

test("entrance motion runs once as the visitor scrolls and follows page navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const title = page.locator('h1[data-enter="title"]');
  await expect(title).toBeVisible();
  await expect(title).toHaveCSS("animation-name", "studio-enter");
  await expect(page.locator('[data-enter="visual"] [data-art-motion="spark"]').first())
    .toHaveCSS("animation-name", "studio-spark-enter");

  const pricingIntro = page.locator("#pricing header[data-reveal]");
  await expect(pricingIntro).toBeVisible();
  await expect(pricingIntro).not.toHaveAttribute("data-revealed", "");
  await expect(pricingIntro).toHaveCSS("opacity", "1");
  await pricingIntro.scrollIntoViewIfNeeded();
  await expect(pricingIntro).toHaveAttribute("data-revealed", "");
  await expect(pricingIntro).toHaveCSS("animation-name", "studio-enter");
  await pricingIntro.evaluate(async element => {
    await Promise.all(element.getAnimations().map(animation => animation.finished));
  });
  await page.evaluate(() => window.scrollTo(0, 0));
  await pricingIntro.scrollIntoViewIfNeeded();
  expect(await pricingIntro.evaluate(element => element.getAnimations().length)).toBe(0);

  await page.locator('.desktop-nav a[href="/services"]').click();
  await expect(page).toHaveURL(/\/services$/);
  const serviceCard = page.locator('.service-list article[data-reveal="card"]').first();
  await serviceCard.scrollIntoViewIfNeeded();
  await expect(serviceCard).toHaveAttribute("data-revealed", "");
});

test("native scrolling leaves every section accessible and the header marks the current page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/en");
  const home = page.locator("#top");
  await expect(home.locator("h1")).toHaveCount(1);
  await expect(home.locator("#services article h2")).toHaveCount(3);
  await expect(home.locator("#services article a")).toHaveCount(3);
  for (const id of ["about", "work", "pricing", "faq", "contact"]) {
    await expect(home.locator("#" + id + " h2").first()).toBeVisible();
  }
  const wheel = page.evaluate(() => new Promise<boolean>(resolve => {
    window.addEventListener("wheel", event => requestAnimationFrame(() => resolve(event.defaultPrevented)), { once: true });
  }));
  await page.mouse.move(160, 320);
  await page.mouse.wheel(0, 450);
  expect(await wheel).toBe(false);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  const position = await page.evaluate(() => window.scrollY);
  await page.keyboard.press("PageDown");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(position);

  const nav = page.locator(".desktop-nav");
  await page.locator("#pricing-title").scrollIntoViewIfNeeded();
  await expect(page.locator("#pricing-title")).toBeInViewport();
  await nav.getByRole("link", { name: "Pricing", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/pricing$/);
  await expect(nav.getByRole("link", { name: "Pricing" })).toHaveAttribute("aria-current", "page");
});

test("the first mobile screen presents the offer and both primary actions", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const hero = page.getByRole("region", { name: /طراحی وب‌سایت و مدیریت اینستاگرام/ });
  await expect(hero.getByRole("heading", { level: 1 })).toBeInViewport();
  await expect(hero.getByRole("link", { name: "تماس تلفنی" })).toBeInViewport();
  const services = hero.getByRole("link", { name: "مشاهده همه خدمات" });
  await expect(services).toBeInViewport();
  await services.click();
  await expect(page).toHaveURL(/\/services$/);
  const choices = page.locator(".service-list");
  await choices.getByRole("link", { name: /طراحی وب‌سایت/ }).click();
  await expect(page).toHaveURL(/\/services\/web-development$/);
  await page.goBack();
  await choices.getByRole("link", { name: /مدیریت و تولید محتوای اینستاگرام/ }).click();
  await expect(page).toHaveURL(/\/services\/instagram-management$/);
});

test("portfolio cards are bilingual image previews linked directly to project websites", async ({ page }) => {
  await page.goto("/en/work");
  await expect(page.getByRole("link", { name: "Visit website: OFOQ" })).toBeVisible();
  await expect(page.getByRole("link", { name: "View project details" }).first()).toHaveAttribute("href", "/en/work/ofoq");
  await expect(page.getByRole("link", { name: "Visit website: Aura Disposable" })).toBeVisible();
  await expect(page.getByRole("link", { name: "View project details: DigiMoragheb" })).toHaveAttribute("href", "/en/work/digimoragheb");
  const simone = page.getByRole("link", { name: "Visit website: Simone Food" });
  await expect(simone).toHaveAttribute("href", "https://simonefood.ir");
  await expect(page.locator(".project-card").filter({ has: simone }).getByRole("link", { name: "View project details" }))
    .toHaveAttribute("href", "/en/work/simone-food");
  await expect(page.locator(".project-card__media")).toHaveCount(11);
  await expect(page.locator(".project-card__media").first()).toHaveAttribute("href", "https://ofoqbuild.com");
  await expect(page.locator(".project-card__media").first()).toHaveAttribute("target", "_blank");
  await expect(page.locator(".project-card img").first()).toHaveJSProperty("complete", true);
  await expect(page.locator(".project-card__summary, .project-card__facts, .project-archive")).toHaveCount(0);

  await page.goto("/work");
  await expect(page.getByRole("link", { name: "بازدید از وب‌سایت: افق" })).toBeVisible();
  await expect(page.getByRole("link", { name: "بازدید از وب‌سایت: نورنگار" })).toBeVisible();
  await expect(page.getByRole("link", { name: "بازدید از وب‌سایت: سیمون فود" })).toHaveAttribute("href", "https://simonefood.ir");
  await expect(page.getByText(/سکّو|سکو/)).toHaveCount(0);
});

test("website portfolio ends with a localized project consultation action", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [prefix, label, href] of [
    ["", "تماس برای مشاوره", "tel:+989116004866"],
    ["/en", "Email us", "/en/contact#message"],
    ["/it", "Scrivici", "/it/contact#message"],
  ]) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${prefix}/work`);
    const card = page.locator("main > .work-page-gallery + .work-page-cta:last-child");
    await expect(card).toHaveCount(1);
    await expect(card.getByRole("heading", { level: 2 })).toBeVisible();
    const action = card.getByRole("link", { name: label, exact: true });
    await expect(action).toHaveAttribute("href", href);
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await action.scrollIntoViewIfNeeded();
      await expect(action).toBeInViewport();
      const bounds = await card.boundingBox();
      const buttonBounds = await action.boundingBox();
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width + 1);
      expect(buttonBounds!.height).toBeGreaterThanOrEqual(44);
    }
  }
});

test("portfolio imagery and cards remain responsive", async ({ page }) => {
  const widths = [1440, 900, 390] as const;

  for (const width of widths) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/en/work");
    const mockupImage = page.locator(".project-card__stage img").first();
    await expect(mockupImage).toHaveJSProperty("complete", true);
    const mockupSrc = await mockupImage.evaluate((element: HTMLImageElement) => element.currentSrc);
    expect(decodeURIComponent(mockupSrc)).toContain("ofoq-mockup.webp");
    const card = await page.locator(".project-card__media").first().boundingBox();
    expect(card).not.toBeNull();
    expect(card!.width).toBeGreaterThan(card!.height);
    expect(card!.width).toBeLessThanOrEqual(width);

    const simonePreview = page.getByRole("link", { name: "Visit website: Simone Food" }).locator("img");
    await simonePreview.scrollIntoViewIfNeeded();
    await expect.poll(() => simonePreview.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    const simoneSrc = await simonePreview.evaluate((image: HTMLImageElement) => image.currentSrc);
    expect(decodeURIComponent(simoneSrc)).toContain("simone-food-mockup.webp");
  }
});

test("compact portfolio controls keep the arrow centered in its circle", async ({ page }) => {
  for (const width of [390, 900]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/en/work");
    const control = page.locator(".project-card__visit").first();
    const metrics = await control.evaluate((element) => {
      const button = element.getBoundingClientRect();
      const icon = element.querySelector("span")?.getBoundingClientRect();

      return {
        width: button.width,
        height: button.height,
        borderRadius: getComputedStyle(element).borderRadius,
        iconOffsetX: icon ? (icon.left + icon.width / 2) - (button.left + button.width / 2) : null,
        iconOffsetY: icon ? (icon.top + icon.height / 2) - (button.top + button.height / 2) : null,
      };
    });

    expect(metrics.width).toBeCloseTo(44, 2);
    expect(metrics.height).toBeCloseTo(44, 2);
    expect(metrics.borderRadius).toBe("50%");
    expect(metrics.iconOffsetX).toBeCloseTo(0, 2);
    expect(metrics.iconOffsetY).toBeCloseTo(0, 2);
  }
});

test("landing questions can be opened from the keyboard", async ({ page }) => {
  await page.goto("/en");
  const first = page.locator("#faq details").first();
  await first.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(first.locator("p")).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(first.locator("p")).toBeHidden();
});

test("every portfolio entry has a Persian and English detail page", async ({ request }) => {
  const slugs = [
    "ofoq",
    "aura-disposable",
    "digimoragheb",
    "ermetes",
    "nafis-teb",
    "karats-diamond",
    "simone-food",
    "kashiland",
    "mehrshad-store",
    "paytakhte-ketab",
    "noornegar",
    "jaheshino",
  ];

  for (const slug of slugs) {
    expect((await request.get(`/work/${slug}`)).ok()).toBe(true);
    expect((await request.get(`/en/work/${slug}`)).ok()).toBe(true);
  }

  expect((await request.get("/work/sakkou-cowork")).status()).toBe(404);
});

test("email contact validates both fields, preserves a failed enquiry and confirms a successful send", async ({ page }) => {
  await page.goto("/en/contact");
  const email = page.getByRole("textbox", { name: "Your email" });
  const message = page.getByRole("textbox", { name: "Your message" });
  const submit = page.getByRole("button", { name: "Send message" });
  const status = page.getByRole("status");
  await expect(page.locator('a[href^="tel:"], input[type="tel"]')).toHaveCount(0);
  await email.fill("reader@example.test");
  await message.fill("   ");
  await submit.click();
  await expect(message).toHaveAttribute("aria-invalid", "true");
  await expect(message).toBeFocused();
  await expect(status).toContainText("Tell us a little about your project");
  await message.fill("A website for my studio.");
  let attempts = 0;
  await page.route("**/api/contact", route => {
    const data = new URLSearchParams(route.request().postData() ?? "");
    expect(data.get("email")).toBe("reader@example.test");
    expect(data.get("message")).toBe("A website for my studio.");
    expect(data.has("phone")).toBe(false);
    attempts++;
    return route.fulfill({status: attempts === 1 ? 503 : 200, json:{status: attempts === 1 ? "unavailable" : "sent"}});
  });
  await submit.click();
  await expect(status).toContainText("try again later");
  await expect(message).toHaveValue("A website for my studio.");
  await submit.click();
  await expect(status).toContainText("Your message reached FMS");
  await expect(email).toHaveValue("");
  await expect(message).toHaveValue("");
});

test("service directory links to all primary services and website specialties", async ({ page }) => {
  const paths = ["web-development/corporate-website", "web-development/online-store", "web-development/personal-website"];
  for (const prefix of ["", "/en"]) {
    await page.goto(prefix + "/services");
    await expect(page.locator("#services article h2")).toHaveCount(3);
    await expect(page.locator("#services a")).toHaveCount(3);
    for (const service of ["web-development", "instagram-management", "smart-support"]) {
      await expect(page.locator(`#services a[href="${prefix}/services/${service}"]`)).toBeVisible();
    }
    await expect(page.locator("#process ol li")).toHaveCount(5);
    for (const path of paths) {
      const href = prefix + "/services/" + path;
      await page.locator(`#services a[href="${prefix}/services/${path.split("/")[0]}"]`).click();
      const specialty = page.locator(`main ul a[href="${href}"]`).first();
      await expect(specialty).toBeVisible();
      await specialty.click();
      await expect(page.getByRole("main").getByRole("heading", {level: 1})).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://futuremservices.ir" + href);
      await page.goto(prefix + "/services");
    }
  }
});

test("individual Instagram service pages retain valid URLs and sitemap entries", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const prefix of ["", "/en", "/it"]) {
    for (const slug of ["posts-and-stories", "reels-production"]) {
      const href = `${prefix}/services/instagram-management/${slug}`;
      expect(sitemap).toContain(`<loc>https://futuremservices.ir${href}</loc>`);
      expect((await page.goto(href))?.ok()).toBe(true);
      await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://futuremservices.ir" + href);
    }
  }
});

test("technical SEO endpoints and metadata are present", async ({ page, request }) => {
  await page.goto("/en/services/web-development");
  await expect(page).toHaveTitle(/Website design & development/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en\/services\/web-development$/);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/en/services/web-development");
  const sitemapPaths = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => new URL(url).pathname);
  expect(sitemapPaths).toContain("/work/simone-food");
  expect(sitemapPaths).toContain("/en/work/simone-food");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap:");
});

test("the homepage identifies the FMS brand and links to the indexable main pages", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/فیوچر مدیا سرویسز \(FMS\)/);
  const graph = (await page.locator('script[type="application/ld+json"]').allTextContents())
    .flatMap(text => {
      const node = JSON.parse(text);
      return node["@graph"] ?? [node];
    });
  const website = graph.find(node => node["@type"] === "WebSite");
  const organization = graph.find(node => node["@type"] === "Organization");
  expect(website).toMatchObject({
    name: "Future Media Services",
    alternateName: expect.arrayContaining(["FMS", "فیوچر مدیا سرویسز"]),
    url: "https://futuremservices.ir/",
  });
  expect(organization).toMatchObject({
    name: website.name,
    alternateName: website.alternateName,
    logo: "https://futuremservices.ir/icon.png",
    address: {
      "@type": "PostalAddress",
      streetAddress: "چهارراه میکاییل، جنب کوچهٔ یاس، ساختمان واحدهای فناور",
      addressLocality: "رشت",
      addressRegion: "گیلان",
      addressCountry: "IR",
    },
  });
  expect((await request.get("/icon.png")).ok()).toBe(true);

  const paths = ["/services", "/services/web-development", "/services/instagram-management", "/services/smart-support", "/pricing", "/work", "/about", "/contact", "/blog"];
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of paths) {
    expect(await page.locator(`a[href="${path}"]`).count()).toBeGreaterThan(0);
    expect(sitemap).toContain(`<loc>https://futuremservices.ir${path}</loc>`);
  }
  for (const path of paths) {
    await page.goto(path);
    await expect(page).toHaveTitle(/FMS/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://futuremservices.ir${path}`);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});

for (const width of [320, 390, 768, 1440, 2560]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/en", "/en/work/ofoq", "/services/instagram-management"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await page.evaluate(() => document.fonts.ready);
      const dimensions = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 1);
    }
  });
}

test("the homepage previews real Instagram profiles in readable phone frames and links to the full gallery", async ({ page }) => {
  const handles = ["noora.skinhouse", "pettopofficial", "thermowood.sirjan"];
  for (const prefix of ["", "/en", "/it"]) {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(prefix || "/");
    const preview = page.locator("#instagram-work");
    const cards = preview.locator("[data-instagram-project]");
    await expect(cards).toHaveCount(3);
    expect(await cards.evaluateAll(elements => elements.map(element => element.getAttribute("data-instagram-project")))).toEqual(handles);
    await expect(preview.getByRole("heading", { level: 2 })).toContainText(prefix ? "Instagram" : "اینستاگرام");
    await expect(page.locator("#work [data-work]")).toHaveCount(0);
    await expect(page.locator("#work article[data-project]")).toHaveCount(3);
    const rail = cards.first().locator("..");

    for (const handle of handles) {
      const card = preview.locator(`[data-instagram-project="${handle}"]`);
      await card.scrollIntoViewIfNeeded();
      await expect(card.locator("[data-instagram-phone]")).toHaveCount(1);
      await expect(card.locator(`a[href="https://www.instagram.com/${handle}/"]`)).toBeVisible();
      await expect.poll(() => card.locator("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    }

    for (const width of [320, 390, 768, 1120, 1121, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const layout = await rail.evaluate(grid => ({
        scrollWidth: grid.scrollWidth,
        clientWidth: grid.clientWidth,
        minimumPhoneWidth: Math.min(...Array.from(grid.querySelectorAll<HTMLElement>("[data-instagram-phone]")).map(phone => phone.offsetWidth)),
      }));
      expect(layout.minimumPhoneWidth).toBeGreaterThanOrEqual(170);
      if (width <= 1120) {
        expect(layout.scrollWidth).toBeGreaterThan(layout.clientWidth);
      } else {
        expect(layout.scrollWidth).toBeLessThanOrEqual(layout.clientWidth + 1);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }

    const all = preview.locator(`a[href="${prefix}/services/instagram-management#instagram-portfolio"]`);
    await expect(all).toBeVisible();
    await all.click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/services/instagram-management#instagram-portfolio$`));
    await expect(page.locator("#instagram-portfolio [data-instagram-project]")).toHaveCount(6);
  }
  await page.goto("/en");
  await page.locator('#work a[href="/en/work/ofoq"]').first().click();
  await expect(page).toHaveURL(/\/en\/work\/ofoq$/);
});

test("the about page shows the office address in each language", async ({ page }) => {
  for (const [prefix, address] of [
    ["", "گیلان، رشت، چهارراه میکاییل، جنب کوچهٔ یاس، ساختمان واحدهای فناور"],
    ["/en", "Technology Units Building, next to Yas Alley, Mikaeil Crossroads, Rasht, Gilan, Iran"],
    ["/it", "Edificio delle unità tecnologiche, accanto a vicolo Yas, incrocio Mikaeil, Rasht, Gilan, Iran"],
  ] as const) {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(`${prefix}/about`);
    await expect(page.locator("main address")).toHaveText(address);
    await expect(page.locator("main address")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  }
});

test("mobile visitors can see the three services and current starting prices", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/services");
  const websites = page.locator('.service-list a[href="/services/web-development"]');
  const instagram = page.locator('.service-list a[href="/services/instagram-management"]');
  const support = page.locator('.service-list a[href="/services/smart-support"]');
  await expect(support).toContainText("۳٬۰۰۰٬۰۰۰ تومان");
  await expect(support).toBeInViewport();
  await expect(websites).toBeInViewport();
  await expect(instagram).toBeInViewport();
  await expect(websites).toContainText("۴۵ میلیون تومان");
  await expect(instagram).toContainText("۱۱٫۹ میلیون تومان");
  await instagram.click();
  const jump = page.locator('.service-detail__hero a[href="#instagram-portfolio"]');
  await jump.click();
  await expect(page.getByRole("heading", { name: "نمونه‌کارهای اینستاگرام", exact: true })).toBeInViewport();
});

test("Instagram pricing links lead to all three monthly packages without the calculator in each locale", async ({ page }) => {
  for (const prefix of ["", "/en", "/it"]) {
    await page.goto(`${prefix}/pricing`);
    await page.locator('label:has(input[name="finder-service"][value="instagram-management"])').click();
    const panel = page.locator("#finder-instagram-management");
    const service = `${prefix}/services/instagram-management`;
    const packages = panel.locator(`a[href="${service}#service-pricing-title"]`);
    await expect(packages).toBeVisible();
    await expect(page.locator('a[href*="#instagram-estimator"]')).toHaveCount(0);
    await packages.click();
    await expect(page.locator("#service-pricing-title")).toBeVisible();
    await expect(page.locator(".pricing-plan")).toHaveCount(3);
    await expect(page.locator("#instagram-estimator")).toHaveCount(0);
    await expect(page.locator("#instagram-individual-rates")).toHaveCount(0);
    await expect(page.locator('a[href*="#instagram-estimator"]')).toHaveCount(0);
  }
});

test("the Persian journal contents and sources can be reached without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto("/blog/instagram-visual-identity-content-system-guide");
    const contents = page.getByRole("navigation", { name: "فهرست این نوشته" });
    await contents.locator("summary").click();
    const sources = contents.locator('a[href="#blog-sources-title"]');
    await sources.click();
    await expect(page.locator("#blog-sources-title")).toBeInViewport();
    await expect(page.getByRole("main").locator('a[href^="https://"]').first()).toBeAttached();
  } finally {
    await context.close();
  }
});


test("Italian visitors can switch a case study, compare plans and request contact", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/work/ermetes");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "Italiano", exact: true }).click();
  await expect(page).toHaveURL(/\/it\/work\/ermetes$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "it");
  await expect(page.getByRole("link", { name: "Visita il sito ufficiale" })).toHaveAttribute("href", "https://www.ermetes.it/");
  await page.goto("/it/pricing");
  const instagram = page.locator('label:has(input[name="finder-service"][value="instagram-management"])');
  await instagram.click();
  const panel = page.locator("#finder-instagram-management");
  const plan = panel.getByRole("article", { name: "Argento" });
  await expect(plan.getByRole("heading")).toHaveText("Argento");
  await expect(plan).toContainText("16,4 mln");
  await plan.getByRole("link", { name: "Scrivici" }).click();
  await expect(page).toHaveURL(/\/it\/contact#message$/);
  await page.getByRole("textbox", { name: "La tua email" }).fill("reader@example.test");
  await page.getByRole("textbox", { name: "Il tuo messaggio" }).fill("   ");
  await page.locator('button[type="submit"]').click();
  await expect(page.getByRole("status")).toContainText("Descrivi brevemente il tuo progetto");
  await page.goto("/it/services/instagram-management");
  await expect(page.locator(".pricing-plan")).toHaveCount(3);
  await expect(page.getByRole("heading", { name: "Argento", exact: true })).toBeVisible();
});

test("mobile website plans stay in sync when picked by name or swiped", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [prefix, width] of [["", 390], ["/en", 375], ["/it", 320]] as const) {
    await page.setViewportSize({ width, height: 812 });
    await page.goto(prefix + "/services/web-development#service-pricing-title");
    const choices = page.locator(".plan-picker button");
    const rail = page.locator(".pricing-plans--carousel");
    await expect(choices).toHaveCount(3);
    for (const index of [2, 1, 0]) {
      await choices.nth(index).click();
      await expect(choices.nth(index)).toHaveAttribute("aria-pressed", "true");
      await expect.poll(() => rail.evaluate(element => {
        const bounds = element.getBoundingClientRect();
        const center = bounds.left + bounds.width / 2;
        return Array.from(element.children).findIndex(card => {
          const box = card.getBoundingClientRect();
          return box.left < center && center < box.right;
        });
      })).toBe(index);
    }
    await rail.evaluate(row => { row.scrollLeft = (getComputedStyle(row).direction === "rtl" ? -1 : 1) * row.scrollWidth; });
    await expect(choices.last()).toHaveAttribute("aria-pressed", "true");
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(choices.first()).toBeHidden();
  }
});

test("project previews switch between real devices and return focus when closed", async ({ page }) => {
  for (const [prefix, width] of [["", 375], ["/it", 768], ["/en", 1440]] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(prefix + "/work/ofoq");
    const open = page.locator('figure a[aria-haspopup="dialog"]');
    await open.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    const capture = dialog.locator("img");
    await expect(capture).toHaveAttribute("src", width < 600 ? "/projects/ofoq-mobile.webp" : "/projects/ofoq-desktop.webp");
    for (const device of ["desktop", "tablet", "mobile"]) {
      await dialog.locator('input[value="' + device + '"]').check();
      const src = "/projects/ofoq-" + device + ".webp";
      await expect(capture).toHaveAttribute("src", src);
      await expect(dialog.getByRole("link")).toHaveAttribute("href", src);
      await expect.poll(() => capture.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
      await expect(dialog.getByRole("button")).toBeInViewport();
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(open).toBeFocused();
  }
  await page.goto("/work/mehrshad-store");
  await expect(page.locator('figure a[aria-haspopup="dialog"]')).toHaveCount(0);
});

test("the Persian footer links to a contact page with a single direct-call action", async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const footer = page.locator("footer");
    await expect(footer.locator(".site-footer__call")).toHaveCount(0);
    await footer.getByRole("link", { name: "تماس", exact: true }).click();
    await expect(page).toHaveURL(/\/contact$/);
    const panel = page.locator("#phone");
    await expect(panel.getByRole("link")).toHaveCount(1);
    await expect(panel.getByRole("link")).toHaveAttribute("href", "tel:+989116004866");
    await expect(panel.getByRole("button")).toHaveCount(0);
    await expect(footer.locator('a[href^="tel:"]')).toHaveCount(0);
  }
});
