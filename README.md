# Gap Navbati deployment

## Vercel

Vercel loyihasining **Environment Variables** bo'limiga quyidagini qo'shing:

```text
VITE_POCKETBASE_URL=https://sizning-pocketbase-domeningiz
```

Bu qiymat PocketBase joylashtirilgan HTTPS domen bo'lishi kerak. `localhost`,
`127.0.0.1` va faqat port yozilmaydi. URL bo'lmasa production build xato bilan
to'xtaydi; shu sababli frontend noto'g'ri backendga deploy qilinmaydi.

## PocketBase server

Lokal ishga tushirishda faqat port bandligini tekshiradigan skriptdan foydalaning:

```powershell
.\scripts\serve-pocketbase.ps1
```

`pocketbase.exe serve` buyrug'ini ikkinchi terminalda qayta ishga tushirmang:
skript ishlayotgan PocketBase'ni aniqlab, xatosiz yakunlanadi. Sayt manzili
`http://127.0.0.1:8090`, admin dashboard esa `http://127.0.0.1:8090/_/`.

PocketBase'ni HTTPS domen bilan ishga tushiring va Vercel domeniga CORS ruxsat
bering:

```powershell
.\pocketbase.exe serve your-pocketbase-domain.example --https=0.0.0.0:443 --origins=https://navbat-rosy.vercel.app
```

`your-pocketbase-domain.example` o'rniga haqiqiy PocketBase domenini yozing.

## Admin yaratish

PocketBase `/_/` dashboardida superuser orqali **admins** auth collectioniga
email, parol va `name` bilan administrator yarating. Admin panel aynan shu
akkaunt orqali kiradi; frontendda parol saqlanmaydi.
