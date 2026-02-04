// @ts-check
import { test, expect } from '@playwright/test';

test('añadir producto a la cesta', async ({ page }) => {
  // Navegar a El Corte Inglés
  await page.goto('https://www.elcorteingles.es/');

  // Aceptar cookies si aparece el banner
  const cookieBanner = page.getByRole('button', { name: /aceptar|acepto/i });
  if (await cookieBanner.isVisible().catch(() => false)) {
    await cookieBanner.click();
  }

  // Hacer clic en el icono del menú hamburguesa en la esquina superior izquierda
  await page.locator('button[aria-label*="menu"], button[class*="menu"]').first().click();

  // Hacer clic en "Deporte"
  await page.getByRole('link', { name: /deporte/i }).click();

  // Hacer clic en "Hombre"
  await page.getByRole('link', { name: /hombre/i }).click();

  // Hacer clic en "Calzado"
  await page.getByRole('link', { name: /Calzado/i }).click();

  // Hacer clic en "Casual sneaker"
  await page.getByRole('link', { name: /Casual sneaker/i }).click();

  // Seleccionar el primer producto disponible
  await page.locator('article').first().click();

  // Hacer clic en "Añadir a la cesta"
  await page.getByRole('button', { name: /añadir a la cesta/i }).first().click();

  // Confirmar añadiendo de nuevo si aparece otro botón
  const confirmButton = page.getByRole('button', { name: /añadir a la cesta/i });
  if (await confirmButton.isVisible().catch(() => false)) {
    await confirmButton.click();
  }

  // Hacer clic en el icono de la cesta
  await page.getByRole('link', { name: /cesta|carrito/i }).click();

  // Verificar que hay al menos un producto en la cesta
  await expect(page.locator('article').first()).toBeVisible();
});