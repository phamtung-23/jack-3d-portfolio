import type { FC } from 'react';
import { FadeIn, Magnet, ContactButton } from './components';
import { CONTACT_HREF } from './config';
import heroImage from './assets/hero.webp';

// Ba mục đầu cuộn tới section cùng trang (id đặt trên từng <section>),
// mục cuối đi thẳng tới kênh liên hệ.
const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: CONTACT_HREF },
];

const HeroSection: FC = () => {
  return (
    <section className="h-screen flex flex-col relative" style={{ overflowX: 'clip' }}>
      <FadeIn as="nav" delay={0} y={-20} className="px-6 md:px-10 pt-6 md:pt-8">
        <div className="flex justify-between items-center">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
            >
              {label}
            </a>
          ))}
        </div>
      </FadeIn>

      <div className="overflow-hidden flex-1 flex items-center justify-center">
        <FadeIn
          as="h1"
          delay={0.15}
          y={40}
          className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] mt-6 sm:mt-4 md:-mt-5"
        >
          Hi, i&apos;m jack
        </FadeIn>
      </div>

      <div className="pb-7 sm:pb-8 md:pb-10 flex justify-between items-end px-6 md:px-10 relative z-20">
        <FadeIn delay={0.35} y={20}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px] text-[clamp(0.75rem,1.4vw,1.5rem)]">
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>

      {/* Định vị ở lớp ngoài, hiệu ứng ở lớp trong: framer-motion ghi `transform`
          inline cho x/y, đè mất `-translate-x-1/2` nếu đặt chung một phần tử —
          nhân vật lệch hẳn sang phải và bị cắt nửa trên điện thoại.
          Dưới `sm` tiêu đề nhỏ (14vw), nhân vật nằm ngay DƯỚI nó thay vì đè lên. */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[240px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-[calc(50%+2rem)] sm:top-auto sm:bottom-0">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src={heroImage}
              alt="Jack"
              width={1040}
              height={1126}
              className="w-full h-auto block"
            />
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
