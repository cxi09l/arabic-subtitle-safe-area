# Arabic Subtitle Safe-Area Preview

[Try the live tool](https://cxi09l.github.io/arabic-subtitle-safe-area/) · [العربية](#العربية) · [Guide sources](docs/sources.html) · [Before/after demo](docs/demo.mp4)

See where Arabic subtitles land on a 9:16 video before publishing. Load a local video and a UTF-8 `.srt` or `.vtt`, then click a cue to jump to its time. Amber shows where the caption crosses the current guide. Lift the caption, adjust its size or test a guide for your destination.

![Subtitle Safe Area showing an Arabic cue crossing a guide](docs/workbench.webp)

## Try it

1. Load the built-in sample, or choose your video and subtitle file. Nothing you import is uploaded.
2. Select a placement guide. The default vertical overlay is illustrative. The centered square guide models crop geometry plus side padding. The Meta preset covers the bottom 35% recommendation for 9:16 Reels **ads only**; it does not represent the organic feed or all controls. Set your own physical margins with Custom.
3. Look for cue warnings and click a timestamp to inspect it. The live preview names the crossed edges. Export CSV to take the cue timings, checks, and active guide settings into review.

Caption direction is automatic per source line, with RTL/LTR overrides. The preview renders a plain-text version of WebVTT and SRT inputs; authored formatting and placement are not reproduced. CSV and list check individual cues; overlapping cues stack in the live preview where their stacked positions are checked. The app checks placement, not caption quality, pixel-perfect shaping on another device, baked-in subtitles, or the crop that a platform will apply after upload. It does not burn subtitles into the video. Non-9:16 videos are letterboxed inside the preview; guide measurements are relative to the 9:16 canvas. Video codecs depend on the browser.

## Run locally

```sh
npm start
# Open http://127.0.0.1:4173/
npm test
# Optional browser checks, in a second shell while npm start is running:
npm ci
npx playwright install chromium firefox webkit
npm run test:browser -- chromium
```

Runtime has no dependencies, accounts, analytics or uploads. Static HTML, CSS and JavaScript. The bundled clip is synthetic; it contains no personal footage. MIT license.

## العربية

**معاينة مساحة الترجمة الآمنة.** شوف مكان الترجمة العربية على فيديو عمودي قبل النشر. اختر الفيديو وملف الترجمة `SRT` أو `VTT` بترميز UTF-8، أو جرّب المقطع المرفق. إذا تجاوز النص الدليل، يظهر تنبيه مع الوقت والجهة. اضغط على أي سطر للانتقال إلى موضعه، وعدّل ارتفاع النص أو حجمه، أو احفظ نتيجة الفحص بصيغة CSV.

الدليل العمودي توضيحي، ويمكنك ضبط الهوامش بنفسك. خيار المربع يحاكي الاقتصاص الهندسي من المنتصف مع هامش جانبي. خيار ريلز مبني على توصية ميتا **للإعلانات فقط**، وليس محاكاة لواجهة المقاطع العادية. عاين النتيجة داخل التطبيق قبل النشر لأن موضع الأزرار والاقتصاص قد يختلفان. ملفاتك تبقى على جهازك. الأداة للمعاينة ولا تدمج الترجمة مع الفيديو.
