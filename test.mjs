import { chromium } from "playwright";
import { preview } from "vite";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
const server = await preview({
  base: "/arthur_moreira/",
  preview: { host: "127.0.0.1", port: 4173, strictPort: true },
});
const browser = await chromium.launch(
  process.env.CI ? {} : { executablePath: "/usr/bin/chromium" },
);
try {
  for (const width of [1440, 375, 320, 390, 768, 1024, 1920]) {
    const context = await browser.newContext({
      viewport: { width, height: 1020 },
      reducedMotion: "reduce",
    });
    const p = await context.newPage();
    await p.addInitScript(() => {
      localStorage.setItem(
        "publicRepos",
        JSON.stringify({
          time: Date.now(),
          data: ["beluga-moldes-utilidades", "veyra"].map((name) => ({
            name,
            language: null,
            pushed_at: "2026-01-01T00:00:00Z",
          })),
        }),
      );
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (response) => {
      if (
        new URL(response.url()).origin === new URL(p.url()).origin &&
        response.status() >= 400
      )
        errors.push(response.status() + " " + response.url());
    });
    p.setDefaultTimeout(3500);
    await p.goto(process.env.SITE || "http://127.0.0.1:4173/arthur_moreira/");
    await p.waitForSelector("h1");
    await p.evaluate(() => document.fonts.ready);
    assert.equal(await p.locator("h1").innerText(), "Arthur Moreira.");
    assert.equal(await p.locator(".full").count(), 0);
    await p.locator(".stack").scrollIntoViewIfNeeded();
    await p.evaluate(() =>
      Promise.all(Array.from(document.images, (image) => image.decode())),
    );
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.screenshot({ path: "screens/" + width + ".png" });
    for (const lang of ["en", "pt"]) {
      if (lang === "pt") await p.click(".lang");
      const focus =
        lang === "pt"
          ? "Engenharia de Redes | Cibersegurança | Infraestrutura de TI"
          : "Network Engineering | Cybersecurity | IT Infrastructure";
      assert.equal(await p.locator("#home h2").innerText(), focus);
      assert.equal(await p.title(), "Arthur Moreira — " + focus);
      const whatsapp = p.getByRole("link", { name: /WhatsApp/ });
      assert.equal(
        await whatsapp.getAttribute("href"),
        "https://wa.me/5511948081905",
      );
      assert.match(await whatsapp.innerText(), /\+55 \(11\) 94808-1905/);
      assert.equal(
        await whatsapp.locator("img").getAttribute("src"),
        "./whatsapp.svg",
      );
      assert.equal(
        await whatsapp.evaluate(
          (link) => getComputedStyle(link).backgroundColor,
        ),
        "rgb(37, 211, 102)",
      );
      const veyra = p
        .locator("#projects .project")
        .filter({ hasText: "Veyra" });
      assert.match(
        await veyra.innerText(),
        lang === "pt" ? /pela rede local/ : /over a local network/,
      );
      assert.equal(
        await veyra.locator("a").getAttribute("href"),
        "https://github.com/darthackerarth/veyra",
      );
      assert.equal(await p.locator('a[href*="beluga"]').count(), 0);
      await p
        .getByRole("button", {
          name: lang === "pt" ? "Aplicativos" : "Applications",
          exact: true,
        })
        .click();
      assert.equal(await p.locator("#projects .project").count(), 1);
      assert.equal(await veyra.count(), 1);
      await p
        .getByRole("button", {
          name: lang === "pt" ? "Todos" : "All",
          exact: true,
        })
        .click();
      if (width === 320 || width === 1440) {
        const a = await new AxeBuilder({ page: p })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        assert.equal(a.violations.length, 0);
        console.log(
          width,
          lang,
          a.violations.map((v) => [
            v.id,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
          ]),
        );
      }
      assert(
        await p.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth &&
            [...document.querySelectorAll('a[href^="#"]')].every((a) =>
              document.querySelector(a.hash),
            ),
        ),
      );
      const input = p.locator("input");
      await input.fill("fas");
      await input.press("Tab");
      assert.equal(await input.inputValue(), "fastfetch");
      await input.press("Enter");
      await input.press("ArrowUp");
      assert.equal(await input.inputValue(), "fastfetch");
      await input.press("ArrowDown");
      assert.equal(await input.inputValue(), "");
      for (const cmd of [
        "help",
        "whoami",
        "about",
        "skills",
        "projects",
        "experience",
        "education",
        "contact",
        "github",
        "linkedin",
        "ls",
        "pwd",
        "cat about.txt",
        "neofetch",
        "tree",
        "history",
        "date",
        "echo <img src=x>",
        "sudo",
        "clear",
      ]) {
        await input.fill(cmd);
        await input.press("Enter");
        if (cmd !== "clear")
          assert.doesNotMatch(
            await p.locator("pre").last().innerText(),
            /Unknown command|Comando ou arquivo/,
          );
        assert.equal(
          await p.locator("pre").count(),
          cmd === "clear" ? 0 : await p.locator("[role=log]>div").count(),
        );
      }
      assert.equal(await p.locator(".console img").count(), 0);
      for (const node of await p.locator(".map button").all()) {
        await node.click();
        assert.equal(await node.getAttribute("aria-pressed"), "true");
      }
      if (width <= 1000) await p.click(".menu");
      await p.click('nav a[href="#projects"]');
      await p
        .getByRole("button", {
          name: lang === "pt" ? "Cibersegurança" : "Cybersecurity",
          exact: true,
        })
        .click();
      assert.deepEqual(
        await p
          .locator(".project > a")
          .allTextContents()
          .then((names) => names.map((name) => name.trim())),
        ["DarthRecon", "IDORTrooper"],
      );
      await p.locator(".filters button").last().click();
      assert.equal(await p.locator(".project").count(), 1);
      await p.click(".filters button:first-child");
      assert.deepEqual(errors, []);
    }
    console.log(width, "OK");
    await context.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
