# Mimi — رسالة حب ورأس سنة 2027

تجربة عربية RTL من صفحة واحدة، مخصصة لميمي، مبنية باستخدام Vite وReact وTypeScript وTailwind CSS وFramer Motion وLenis.

## المتطلبات
- Node.js 20.19+ أو 22.12+
- npm

## التشغيل المحلي
```bash
npm install
npm run dev
```

## إضافة الأغنية
ضع ملفك الصوتي الشخصي باسم `mimi-song.mp3` داخل `public/audio/`. سيحاول المتصفح بدء التشغيل تلقائياً عند تحميل الصفحة. غالباً ما تمنع المتصفحات تشغيل الصوت غير المكتوم قبل تفاعل المستخدم؛ لذلك تظهر بوابة الدخول. الضغط على زر الظرف يفتح الرسالة ويبدأ تشغيل الصوت بتدرج لطيف. لا يتضمن المستودع أي ملف موسيقي محمي بحقوق نشر.

## البناء والتحقق
```bash
npm run build
npm run preview
```

## النشر على Vercel
1. استورد المستودع `WWW-Alhnani-COM/Mimi` في Vercel.
2. Build Command: `npm run build`
3. Output Directory: `dist`
4. لا توجد متغيرات بيئة مطلوبة.

## النشر على GitHub Pages
المشروع مضبوط على مسار المستودع `/Mimi/` عند ضبط `GITHUB_PAGES=true`.
```bash
npm install
GITHUB_PAGES=true npm run build
npm run deploy:gh-pages
```
ثم من إعدادات المستودع: **Settings → Pages**، اختر النشر من فرع `gh-pages` ومجلد الجذر.

## تخصيص المحتوى
- النصوص العربية داخل `src/App.tsx`.
- الألوان والخطوط والحركات في `src/index.css`.
- مشغل الصوت يستخدم الملف المحلي `/audio/mimi-song.mp3`.
- الحركة تحترم إعداد `prefers-reduced-motion`.
- التاريخ المعروض هو بداية عام 2027؛ لا توجد تواريخ شخصية مفترضة.

## التقنية
React 19 · TypeScript 5.9 · Vite 7 · Tailwind CSS 4 · Framer Motion 12 · Lenis 1 · Lucide React