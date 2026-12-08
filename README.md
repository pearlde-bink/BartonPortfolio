# Barton Nguyen — Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS.

## Chạy trên máy

Cần Node.js 20.9 trở lên.

```bash
npm install
npm run dev        # http://localhost:3000
```

Build bản chạy thật:

```bash
npm run build
npm start
```

## Sửa nội dung

| Muốn sửa | File |
|---|---|
| Trang chi tiết từng dự án | `data/projects.ts` |
| Thẻ dự án, kinh nghiệm, số liệu, case reference | `data/content.ts` |
| Email, menu, link liên hệ | `data/site.ts` |
| Đoạn giới thiệu, học vấn, ngôn ngữ | `components/Hero.tsx`, `About.tsx`, `TechPtit.tsx` |
| Màu sắc | `tailwind.config.ts` |
| Bản tiếng Anh / Nhật / Việt | `data/i18n.ts` |
| Ảnh chân dung | chép ảnh vào `public/Avt.jpg` (đúng chữ hoa, chữ thường; tỉ lệ 4:5) |

Thêm dự án mới: thêm một mục vào `data/projects.ts` và một thẻ cùng `slug` vào `projectCards` trong `data/content.ts`.

Tên và mô tả trang (SEO) nằm ở `app/layout.tsx`.

## Đưa lên mạng

Đẩy thư mục này lên GitHub, rồi import vào Vercel (vercel.com). Không cần cấu hình thêm.
