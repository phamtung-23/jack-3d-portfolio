import type { CSSProperties, ReactNode } from 'react';
import type { ComponentType } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type SupportedTag = 'div' | 'section' | 'header' | 'nav' | 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'a' | 'button' | 'img';

const motionByTag: Record<SupportedTag, ComponentType<HTMLMotionProps<SupportedTag>>> = {
  div: motion.div as never,
  section: motion.section as never,
  header: motion.header as never,
  nav: motion.nav as never,
  h1: motion.h1 as never,
  h2: motion.h2 as never,
  h3: motion.h3 as never,
  p: motion.p as never,
  span: motion.span as never,
  a: motion.a as never,
  button: motion.button as never,
  img: motion.img as never,
};

interface FadeInProps {
  children: ReactNode;
  as?: SupportedTag;
  delay?: number;
  duration?: number;
  x?: number | string;
  y?: number | string;
  className?: string;
  style?: CSSProperties;
}

const FadeIn = ({
  children,
  as = 'div',
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
  style,
}: FadeInProps) => {
  const Component = motionByTag[as] ?? motionByTag.div;

  return (
    <Component
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </Component>
  );
};

export default FadeIn;
