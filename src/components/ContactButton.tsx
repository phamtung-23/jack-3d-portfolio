import type { FC } from 'react';
import { CONTACT_HREF } from '../config';

// Là <a> chứ không phải <button>: bấm vào phải đi đâu đó, và chuột giữa /
// "mở trong tab mới" vẫn dùng được.
const external = /^https?:/.test(CONTACT_HREF);

const ContactButton: FC = () => {
  return (
    <a
      href={CONTACT_HREF}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="inline-block px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white rounded-full bg-[linear-gradient(123deg,#18011F_7%,#B600A8_37%,#7621B0_72%,#BE4C00_100%)] transition-transform duration-200 hover:scale-105"
      style={{
        boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
        outline: '2px solid #FFFFFF',
        outlineOffset: '-3px',
      }}
    >
      Contact Me
    </a>
  );
};

export default ContactButton;
