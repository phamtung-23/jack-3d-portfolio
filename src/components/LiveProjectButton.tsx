import type { FC } from 'react';

interface LiveProjectButtonProps {
  /** Không có link thì không render — nút bấm không đi đâu còn tệ hơn không có nút. */
  href?: string;
}

const LiveProjectButton: FC<LiveProjectButtonProps> = ({ href }) => {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest border-2 border-[#D7E2EA] text-[#D7E2EA] rounded-full hover:bg-[#D7E2EA]/10 transition-colors duration-200"
    >
      Live Project
    </a>
  );
};

export default LiveProjectButton;
