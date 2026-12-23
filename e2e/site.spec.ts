import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
});

test("sem violações WCAG detectadas pelo axe", async ({ page }) => {
  const tags = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];
  const { violations } = await new AxeBuilder({ page })
    .withTags(tags)
    .analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test("falha no envio mostra erro, nunca sucesso", async ({ page }) => {
  let posts = 0;
  await page.route("**/_serverFn/**", async (route) => {
    posts++;
    await new Promise((r) => setTimeout(r, 500));
    await route.fulfill({ status: 500, body: "erro" });
  });
  await page.getByLabel("Nome completo").fill("Teste Local");
  await page.getByLabel("E-mail").fill("teste@example.com");
  await page.getByRole("button", { name: "Enviar e Agendar Aula" }).dblclick();
  await expect(
    page.getByRole("button", { name: "Enviando..." }),
  ).toBeDisabled();
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByText("MENSAGEM ENVIADA!")).toHaveCount(0);
  expect(posts).toBe(1);
});

test("link de pular é o primeiro foco", async ({ page }) => {
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Pular para o conteúdo" }),
  ).toBeFocused();
});
