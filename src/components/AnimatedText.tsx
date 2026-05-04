import type { FC } from 'react';
import { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  children: string;
}

interface CharProps {
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
}

const Char: FC<CharProps> = ({ char, range, progress }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span aria-hidden style={{ opacity: 0 }}>
        {char}
      </span>
      <motion.span
        aria-hidden
        style={{ opacity, position: 'absolute', left: 0, top: 0 }}
      >
        {char}
      </motion.span>
    </span>
  );
};

interface WordToken {
  chars: { char: string; index: number }[];
  trailingSpace: boolean;
}

const tokenize = (text: string): { words: WordToken[]; total: number } => {
  const total = text.length;
  const split = text.split(' ');
  const words: WordToken[] = [];
  let cursor = 0;
  for (let wi = 0; wi < split.length; wi += 1) {
    const word = split[wi];
    const chars = word.split('').map((char) => {
      const entry = { char, index: cursor };
      cursor += 1;
      return entry;
    });
    const trailingSpace = wi < split.length - 1;
    if (trailingSpace) cursor += 1;
    words.push({ chars, trailingSpace });
  }
  return { words, total };
};

const AnimatedText: FC<AnimatedTextProps> = ({ children }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const { words, total } = useMemo(() => tokenize(children), [children]);

  return (
    <p
      ref={ref}
      aria-label={children}
      className="font-medium leading-relaxed max-w-[560px] mx-auto text-center text-[clamp(1rem,2vw,1.35rem)] text-[#D7E2EA] relative"
    >
      {words.map((word, wi) => (
        <span key={wi}>
          <span className="inline-block whitespace-nowrap">
            {word.chars.map(({ char, index }) => (
              <Char
                key={index}
                char={char}
                range={[index / total, (index + 1) / total]}
                progress={scrollYProgress}
              />
            ))}
          </span>
          {word.trailingSpace ? ' ' : null}
        </span>
      ))}
    </p>
  );
};

export default AnimatedText;
