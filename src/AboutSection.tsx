import type { FC } from 'react';
import { FadeIn, AnimatedText, ContactButton } from './components';
import moonIcon from './assets/about/moon.webp';
import p59Icon from './assets/about/p59.webp';
import legoIcon from './assets/about/lego.webp';
import group134Icon from './assets/about/group-134.webp';

const aboutText =
  "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";

const AboutSection: FC = () => {
  return (
    <section id="about" className="min-h-screen px-5 sm:px-8 md:px-10 py-20 flex flex-col justify-center items-center gap-10 sm:gap-14 md:gap-16 relative overflow-hidden">
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <img
          src={moonIcon}
          loading="lazy"
          alt=""
          className="w-full h-auto"
        />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]"
      >
        <img
          src={p59Icon}
          loading="lazy"
          alt=""
          className="w-full h-auto"
        />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <img
          src={legoIcon}
          loading="lazy"
          alt=""
          className="w-full h-auto"
        />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]"
      >
        <img
          src={group134Icon}
          loading="lazy"
          alt=""
          className="w-full h-auto"
        />
      </FadeIn>

      <FadeIn
        as="h1"
        delay={0}
        y={40}
        className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)] relative z-10"
      >
        About me
      </FadeIn>

      <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24 relative z-10">
        <AnimatedText>{aboutText}</AnimatedText>
        <ContactButton />
      </div>
    </section>
  );
};

export default AboutSection;
