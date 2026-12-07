import { useRef, useEffect, useState } from 'react';
import type { FC } from 'react';

// Mọi ảnh trong src/assets/marquee/ đều lên dải này, theo thứ tự tên file.
// Thêm/bớt ảnh chỉ cần thả file vào thư mục — không phải sửa code.
// Vite gắn hash + base path cho từng file, nên deploy dưới thư mục con
// (GitHub Pages) vẫn đúng đường dẫn.
const images = Object.entries(
  import.meta.glob<string>('./assets/marquee/*.{webp,png,jpg,jpeg,gif}', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url);

const half = Math.ceil(images.length / 2);
const rowA = images.slice(0, half);
const rowB = images.slice(half);
const row1 = [...rowA, ...rowA, ...rowA];
const row2 = [...rowB, ...rowB, ...rowB];

// Thẻ 420px + gap 12px. Hàng trên trôi sang PHẢI khi cuộn, nên phải bắt đầu
// lùi trái đúng một bộ ảnh — không thì mép trái hở ra một khoảng đen.
const CARD = 420 + 12;
const row1Lead = rowA.length * CARD;

const MarqueeSection: FC = () => {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const handleScroll = () => {
      const sectionTop = section.getBoundingClientRect().top;
      const scrollOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(scrollOffset);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const shift = offset - 200;

  return (
    <section
      ref={ref}
      aria-label="Selected work"
      className="pt-24 sm:pt-32 md:pt-40 pb-10 bg-[#0C0C0C] overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        <div
          className="flex gap-3"
          style={{ transform: `translateX(${shift - row1Lead}px)`, willChange: 'transform' }}
        >
          {row1.map((src, i) => (
            <img
              key={`r1-${i}`}
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              width={420}
              height={270}
              className="w-[420px] h-[270px] rounded-2xl object-cover flex-shrink-0"
            />
          ))}
        </div>
        <div
          className="flex gap-3"
          style={{ transform: `translateX(${-shift}px)`, willChange: 'transform' }}
        >
          {row2.map((src, i) => (
            <img
              key={`r2-${i}`}
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              width={420}
              height={270}
              className="w-[420px] h-[270px] rounded-2xl object-cover flex-shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarqueeSection;
