# Jack 3D Portfolio

Single-page portfolio cho một 3D creator (nhân vật "Jack"). Build bằng React 18 + TypeScript + Vite + Tailwind CSS, animation chạy bằng Framer Motion.

Trang chỉ là một landing page tĩnh, không backend, không routing. Toàn bộ nội dung (text, ảnh, project list) được hard-code trực tiếp trong các file section.

---

## Tech stack

| Layer | Tool | Version |
|---|---|---|
| Framework | React | ^18.3.1 |
| Ngôn ngữ | TypeScript | ^5.5.3 |
| Build tool | Vite | ^5.4.2 |
| Styling | Tailwind CSS | ^3.4.1 |
| Animation | framer-motion | ^12.38.0 |
| Icons | lucide-react | ^0.344.0 (đã cài, hiện chưa dùng) |
| Font | Google Fonts — Kanit | import qua `src/index.css` |

Node yêu cầu: 18+ (Vite 5).

---

## Bắt đầu nhanh

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build → dist/
npm run preview    # serve thư mục dist
npm run lint       # XEM mục "Known issues" — config hiện đang lỗi
```

---

## Cấu trúc thư mục

```
jack-3d-portfolio/
├── index.html                    # entry HTML, title "Jack -- 3D Creator"
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── main.tsx                  # bootstrap React vào #root
│   ├── App.tsx                   # ghép 5 section theo thứ tự
│   ├── index.css                 # Tailwind + font Kanit + .hero-heading gradient
│   ├── App.css                   # (rỗng, không dùng)
│   ├── HeroSection.tsx
│   ├── MarqueeSection.tsx
│   ├── AboutSection.tsx
│   ├── ServicesSection.tsx
│   ├── ProjectsSection.tsx
│   ├── assets/                   # hero.png, vite.svg, react.svg (assets gốc, một số chưa dùng)
│   └── components/
│       ├── index.ts              # barrel export
│       ├── ContactButton.tsx
│       ├── LiveProjectButton.tsx
│       ├── FadeIn.tsx
│       ├── Magnet.tsx
│       └── AnimatedText.tsx
├── tailwind.config.ts
├── postcss.config.js
├── vite.config.ts
├── eslint.config.js              # ⚠️ đang lỗi, xem mục Known issues
├── tsconfig*.json
└── TODO.md                       # plan build cũ, đã hoàn tất các section
```

---

## Layout của trang

`src/App.tsx` render 5 section, scroll dọc, nền `#0C0C0C`:

1. **HeroSection** — nav 4 link (About / Price / Projects / Contact), heading khổng lồ "Hi, I'm Jack", hình nhân vật có hiệu ứng "magnet" theo chuột, nút Contact Me.
2. **MarqueeSection** — 2 hàng ảnh GIF chạy ngang ngược chiều, tốc độ liên kết với scroll position (parallax).
3. **AboutSection** — heading "About me", đoạn giới thiệu chữ-từng-ký-tự fade theo scroll, 4 ảnh icon ở 4 góc fade-in.
4. **ServicesSection** — nền trắng bo góc trên, list 5 dịch vụ (3D Modeling, Rendering, Motion Design, Branding, Web Design).
5. **ProjectsSection** — heading "Project", 3 card project sticky-stack, scale dần theo scroll progress (hiệu ứng card chồng).

Anchor link trong nav (`#about`, `#projects`, …) hiện **chưa có id tương ứng** trên section — click sẽ không scroll. Cần thêm `id` vào các `<section>` nếu muốn nav hoạt động.

---

## Reusable components (`src/components/`)

| Component | Mô tả | Props chính |
|---|---|---|
| `FadeIn` | Wrapper Framer Motion fade + slide khi vào viewport. | `as` (tag), `delay`, `duration`, `x`, `y`, `className`, `style` |
| `Magnet` | Element hút theo con trỏ chuột khi vào vùng `padding`. | `padding` (px), `strength` (chia dx/dy), `activeTransition`, `inactiveTransition` |
| `AnimatedText` | Một đoạn text mà mỗi ký tự fade từ opacity 0.2 → 1 theo scroll progress của paragraph. | `children: string` |
| `ContactButton` | Nút gradient tím-cam "Contact Me", chưa gắn handler. | — |
| `LiveProjectButton` | Nút outline "Live Project", chưa gắn handler. | — |

Cả 2 button hiện không có `onClick` / `href`. Gắn link CV / contact form / project URL khi đi vào sản xuất.

---

## Style notes

- Color tokens hardcode trong className Tailwind:
  - Nền tối `#0C0C0C`
  - Text sáng `#D7E2EA`
  - Gradient heading `#646973 → #BBCCD7` (class `.hero-heading` trong `index.css`).
- Font duy nhất: **Kanit** import từ Google Fonts trong `src/index.css`. Có alias `font-kanit` trong `tailwind.config.ts` nhưng hiện không dùng (font đặt qua CSS body).
- Responsive đa phần dùng `clamp()` inline cho font-size để scale mượt thay vì breakpoint cứng.
- Scroll ngang bị clip bằng `overflow-x: clip` ở body và root container — cần thiết vì marquee & magnet có thể tràn viewport.

---

## External assets (cần lưu ý)

Trang đang nạp ảnh từ các domain ngoài:

- `shrug-person-78902957.figma.site` — ảnh nhân vật và icon trang trí (Hero, About).
- `motionsites.ai` — 21 GIF preview cho marquee.
- `images.higgs.ai` (qua proxy `d8j0ntlcm91z4.cloudfront.net`) — ảnh project.

**Rủi ro:** các URL này nằm ngoài tầm kiểm soát, có thể bị xoá/đổi bất kỳ lúc nào. Trước khi go-live nên:

1. Tải về `public/` hoặc `src/assets/`.
2. Hoặc đẩy lên CDN của team.
3. Replace URL trong các file section.

Riêng `src/assets/hero.png` đã có sẵn nhưng `HeroSection` đang load từ figma.site thay vì asset local — có thể dùng asset local làm fallback.

---

## Known issues / việc cần làm

1. **Lint không chạy được.** `eslint.config.js` dùng `reactHooks.configs.flat.recommended`, nhưng `eslint-plugin-react-hooks@5.2.0` (đã được npm resolve từ `^5.1.0-rc.0`) đã đổi tên thành `reactHooks.configs.recommended`. Fix nhanh trong `eslint.config.js`:

   ```diff
   - reactHooks.configs.flat.recommended,
   + reactHooks.configs.recommended,
   ```

2. **Anchor nav không hoạt động.** Thêm `id="about"`, `id="projects"`, … vào tag `<section>` tương ứng trong các file section.

3. **Buttons chưa wire handler.** `ContactButton` và `LiveProjectButton` cần `onClick` / `href` thật. Với `LiveProjectButton`, nhận thêm `href` qua props vì mỗi project có URL riêng.

4. **`favicon.svg` chưa được link.** `index.html` đang trỏ `/vite.svg` (không tồn tại trong `public/`). Đổi sang `/favicon.svg`.

5. **Title "Hi, i'm jack" dùng `&apos;`** — render OK nhưng có thể thay bằng `'` thường cho gọn.

6. **`src/App.css` rỗng** và `src/assets/{vite,react}.svg` chưa dùng — có thể xoá.

7. **TODO.md** ghi các section đang `[ ]` nhưng thực tế đã code xong → cập nhật hoặc xoá.

8. **Bundle 290 KB** (94 KB gzip). Phần lớn là `framer-motion`. Nếu cần tối ưu, cân nhắc lazy-load `ProjectsSection` (hoặc chính framer-motion) cho viewport đầu.

9. **A11y:**
   - Nhiều `<img alt="">` cố ý để decorative — OK.
   - Nav link toàn `<a>` không có `aria-current` / focus style rõ — cân nhắc thêm.
   - `Magnet` chạy theo `mousemove` toàn document, không có fallback cho touch — UX mobile không có gì khác biệt, không gây lỗi.

10. **Không có test, không có CI.** Nếu cần, thêm Vitest + GitHub Actions.

---

## Deployment

Sản phẩm là static site, deploy được lên bất kỳ host tĩnh:

```bash
npm run build
# upload thư mục dist/
```

Đã test build local thành công (`vite v5.4.21`, 440 modules, 629 ms).

Gợi ý: Vercel / Netlify / Cloudflare Pages — mặc định tự nhận Vite, không cần config thêm.

---

## Liên hệ bàn giao

Repo gốc: branch `main`, commit khởi tạo `0cc7574 init: project`.
Owner trước: phamtung-23.
