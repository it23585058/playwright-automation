const { test, expect } = require('@playwright/test');


// POSITIVE TEST CASES


test('Pos_Fun_0001 – Basic Greeting (Vanakkam)', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const input = page.locator('textarea');

  await input.type('Vanakkam ');
  await page.waitForTimeout(1500);

  const value = await input.inputValue();
  expect(value).toContain('வணக்கம்');
});

test('Pos_Fun_0002 – Common Question', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const input = page.locator('textarea');

  await input.type('Eppadi irukkinga? ');
  await page.waitForTimeout(1500);

  const value = await input.inputValue();
  expect(value).toContain('எப்படி');
});

test('Pos_Fun_0004 – Compound Sentence', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const input = page.locator('textarea');

  await input.type('Naan veettukku pogiraen aanaal velai irukkiradhu ');
  await page.waitForTimeout(2000);

  const value = await input.inputValue();
  expect(value.length).toBeGreaterThan(10); 
});


// MIXED LANGUAGE TESTS


test('Pos_Fun_0010 – Mixed Thanglish + English', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const input = page.locator('textarea');

  await input.type('Enakku oru email anuppunga ');
  await page.waitForTimeout(1500);

  const value = await input.inputValue();


  expect(value.length).toBeGreaterThan(0);
});


test('Pos_Fun_0011 – Technical Term Command', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const input = page.locator('textarea');

  await input.type('Computer on pannu ');
  await page.waitForTimeout(1500);

  const value = await input.inputValue();

  // System should still respond
  expect(value.length).toBeGreaterThan(0);
});



// NEGATIVE


test('Neg_Fun_0001 – Typo Handling (Double aa)', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const input = page.locator('textarea');

  await input.type('Vanaakkam ');
  await page.waitForTimeout(1500);

  const value = await input.inputValue();

  // Negative test 
  expect(value).not.toContain('வணக்கம்'); 
});

test('Neg_Fun_0005 – Missing Spaces', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const input = page.locator('textarea');

  await input.type('Enakkutheriyaadhu ');
  await page.waitForTimeout(1500);

  const value = await input.inputValue();

  
  expect(value.length).toBeGreaterThan(0);
});

test('Neg_Fun_0006 – Excess Punctuation', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const input = page.locator('textarea');

  await input.type('Enna??? ');
  await page.waitForTimeout(1500);

  const value = await input.inputValue();
  expect(value).toContain('?');
});


// UI BEHAVIOR TEST


test('Pos_UI_0001 – Real-time update after space', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const input = page.locator('textarea');

  await input.type('Hello ');
  await page.waitForTimeout(1000);

  const value = await input.inputValue();
  expect(value.length).toBeGreaterThan(0);
});
