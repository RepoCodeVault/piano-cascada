import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
try {
  const page = await browser.newPage();
  await page.goto(process.env.BASE_URL || 'http://localhost:8765/index.html');
  if (await page.locator('#enterStudio').count()) {
    await page.keyboard.press('Space');
    assert.equal(await page.evaluate(() => __app.S.playing), false);
    await page.click('#enterStudio');
  }
  await page.keyboard.down('a');
  assert.equal(await page.evaluate(() => __app.AUD.manual.has(60)), true);
  await page.keyboard.press('x');
  await page.keyboard.up('a');
  assert.equal(await page.evaluate(() => __app.AUD.manual.size), 0, 'Se libera la octava original');
  await page.keyboard.down('Shift');
  await page.keyboard.down('d');
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  assert.deepEqual(await page.evaluate(() => [__app.AUD.manual.size, __app.AUD.pedal]), [0, false]);
  const result = await page.evaluate(async () => {
    let stopped = 0, grantMic, grantMidi;
    const input = { onmidimessage: null };
    navigator.mediaDevices.getUserMedia = () => new Promise(resolve => grantMic = resolve);
    navigator.requestMIDIAccess = () => new Promise(resolve => grantMidi = resolve);
    for (const id of ['useMic', 'useMidi']) {
      const box = document.getElementById(id);
      box.click();
      box.click();
    }
    grantMic({ getTracks: () => [{ stop: () => stopped++ }] });
    grantMidi({ inputs: [input] });
    await new Promise(resolve => setTimeout(resolve, 30));
    return [stopped, !!input.onmidimessage];
  });
  assert.deepEqual(result, [1, false], 'Se descartan permisos tardíos de micrófono y MIDI');
  console.log('✔ Teclado, pérdida de foco y permisos tardíos');
} finally {
  await browser.close();
}
