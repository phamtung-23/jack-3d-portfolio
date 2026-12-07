# Jack 3D Portfolio

Landing page một trang cho 3D creator: tiêu đề khổng lồ, nhân vật 3D hút theo con trỏ,
dải ảnh trôi theo cuộn trang, phần giới thiệu hiện chữ dần, danh sách dịch vụ và các thẻ
dự án xếp chồng khi cuộn.

React 18 · TypeScript · Vite 5 · Tailwind CSS 3 · Framer Motion. Không backend, không
routing — build ra thư mục `dist/` tĩnh, đặt lên host nào cũng chạy.

## Bắt đầu nhanh

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build      # tsc -b && vite build → dist/
npm run preview    # xem thử bản build
```

Cần Node 18 trở lên.

## Đổi thành của bạn

| Muốn đổi                         | Sửa ở đâu                                                                     |
| -------------------------------- | ----------------------------------------------------------------------------- |
| Link liên hệ (nút + mục Contact) | `src/config.ts` → `CONTACT_HREF` (`mailto:`, Messenger, Zalo, form…)          |
| Ảnh nhân vật ở hero              | `src/assets/hero.webp` (nền trong suốt)                                       |
| Dải ảnh trôi                     | Thả ảnh vào `src/assets/marquee/` — tự lên dải theo thứ tự tên file, chia 2 hàng |
| 4 icon trang trí phần About      | `src/assets/about/`                                                           |
| Dự án                            | Mảng `projects` trong `src/ProjectsSection.tsx`, ảnh ở `src/assets/projects/` |
| Nút "Live Project"               | Thêm `liveUrl` cho dự án — bỏ trống thì nút tự ẩn                             |
| Dịch vụ                          | Mảng `services` trong `src/ServicesSection.tsx`                               |
| Lời giới thiệu                   | `aboutText` trong `src/AboutSection.tsx`                                      |
| Tiêu đề tab, mô tả SEO, favicon  | `index.html`, `public/favicon.svg`                                            |

Ảnh luôn `import` từ `src/assets/` chứ không để link ngoài: Vite gắn hash cho file (cache
lâu được), và trang không vỡ khi host ảnh bên ngoài đổi hay xoá link. Nên nén sang WebP
trước khi thêm — ảnh hero khoảng 1040px ngang, ảnh dự án 1200px, ảnh dải trôi 840×540.

## Bố cục

`src/App.tsx` ghép 5 phần theo thứ tự, nền `#0C0C0C`:

1. **HeroSection** — thanh điều hướng (About · Services · Projects cuộn tới phần tương ứng,
   Contact mở `CONTACT_HREF`), tiêu đề "Hi, I'm Jack", nhân vật có hiệu ứng nam châm.
2. **MarqueeSection** — hai hàng ảnh trôi ngược chiều, tốc độ gắn với vị trí cuộn.
3. **AboutSection** (`#about`) — chữ hiện dần theo cuộn, 4 icon bay vào từ 4 góc.
4. **ServicesSection** (`#services`) — nền trắng, 5 dịch vụ.
5. **ProjectsSection** (`#projects`) — thẻ dự án dính và thu nhỏ dần khi thẻ sau đè lên.

Component dùng lại nằm ở `src/components/`: `FadeIn`, `Magnet`, `AnimatedText`,
`ContactButton`, `LiveProjectButton`.

## Deploy lên Vercel

Vercel tự nhận ra Vite, không cần cấu hình gì thêm:

- **Qua giao diện:** Vercel → Add New → Project → chọn repo này → Deploy. Từ đó mỗi lần
  push lên `main` là tự deploy lại.
- **Qua CLI:** `npx vercel` (bản thử) hoặc `npx vercel --prod`.

Host khác (Netlify, Cloudflare Pages…) cũng chỉ cần lệnh build `npm run build` và thư
mục xuất `dist`. Nếu trang nằm dưới thư mục con (vd GitHub Pages `/<tên-repo>/`) thì
build bằng `npm run build -- --base=/<tên-repo>/`.

## Ghi chú kỹ thuật

- Font **Kanit** nạp từ Google Fonts trong `src/index.css` — đây là request ra ngoài duy
  nhất của trang.
- `FadeIn` dùng framer-motion nên ghi `transform` inline: đừng đặt class `translate-*`
  lên chính `FadeIn`, nó sẽ bị đè. Cần định vị thì bọc một `<div>` bên ngoài (xem ảnh
  nhân vật trong `HeroSection`).
- Cuộn tới các phần dùng `scroll-behavior: smooth`, tự tắt khi hệ điều hành bật giảm
  chuyển động.
- Phần lớn JS (~94 KB gzip) là framer-motion.
