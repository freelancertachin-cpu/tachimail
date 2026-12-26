// Generates golden output by running the REAL website extractor (tools/seo-build/source-index.html,
// block SMARTOTP-START..END) in headless Chromium, so Kotlin parity is checked against the actual JS.
// Usage: node tools/gen_otp_golden.js   (run from android-native/; needs `playwright`)
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const src = fs.readFileSync(path.join(__dirname, '../../tools/seo-build/source-index.html'), 'utf8');
const a = src.indexOf('/*SMARTOTP-START*/'), b = src.indexOf('/*SMARTOTP-END*/');
if (a < 0 || b < 0) throw new Error('extractor markers not found');
const block = src.slice(a, b);
const corpus = require('./otp_corpus.js');
const T0 = 1700000000000;
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage();
  await pg.setContent('<html><body></body></html>');
  const out = await pg.evaluate(({ block, corpus, T0 }) => {
    const fn = new Function(block + '; return smartAnalyze;');
    const sa = fn();
    return corpus.map(c => {
      const r = sa({ subject: c.subject || '', from: c.from || '', fromName: c.fromName || '', text: c.text || '', html: c.html || '', receivedAt: T0 });
      delete r.analyzedAt; return { name: c.name, input: { subject: c.subject || '', from: c.from || '', fromName: c.fromName || '', text: c.text || '', html: c.html || '', receivedAt: T0 }, expected: r };
    });
  }, { block, corpus, T0 });
  fs.writeFileSync(path.join(__dirname, '../app/src/test/resources/golden/otp_golden.json'), JSON.stringify(out, null, 1));
  console.log('cases', out.length, 'with otp', out.filter(o => o.expected.otp).length, 'failed', out.filter(o => o.expected.failed).length);
  await br.close();
})();
