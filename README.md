# HMOCH GROUP

## التشغيل
يتطلب Node.js (إصدار LTS).

    npm install
    npm run dev

ثم افتح http://localhost:3000

## التعديل
- النصوص والبريد: lib/content.ts
- الألوان: app/globals.css
- تصميم الصفحة: app/[lang]/page.tsx

## الرفع إلى GitHub
أنشئ مستودعًا فارغًا، ثم:

    git init
    git add .
    git commit -m "First version"
    git branch -M main
    git remote add origin <رابط المستودع>
    git push -u origin main
