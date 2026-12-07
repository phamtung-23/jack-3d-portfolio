import type { FC } from 'react';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { FadeIn, LiveProjectButton } from './components';
import project1 from './assets/projects/project-1.webp';
import project2 from './assets/projects/project-2.webp';
import project3 from './assets/projects/project-3.webp';
import project4 from './assets/projects/project-4.webp';
import project5 from './assets/projects/project-5.webp';
import project6 from './assets/projects/project-6.webp';
import project7 from './assets/projects/project-7.webp';
import project8 from './assets/projects/project-8.webp';
import project9 from './assets/projects/project-9.webp';

interface Project {
  number: string;
  name: string;
  category: string;
  col1top: string;
  col1bottom: string;
  col2: string;
  liveUrl?: string;
}

// Ảnh nằm ở src/assets/projects/. `liveUrl` để trống thì nút "Live Project" tự ẩn.
const projects: Project[] = [
  {
    number: '01',
    name: 'Nextlevel Studio',
    category: 'Client',
    col1top: project1,
    col1bottom: project2,
    col2: project3,
  },
  {
    number: '02',
    name: 'Aura Brand Identity',
    category: 'Personal',
    col1top: project4,
    col1bottom: project5,
    col2: project6,
  },
  {
    number: '03',
    name: 'Solaris Digital',
    category: 'Client',
    col1top: project7,
    col1bottom: project8,
    col2: project9,
  },
];

interface ProjectCardProps {
  project: Project;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

const ProjectCard: FC<ProjectCardProps> = ({
  project,
  index,
  progress,
  range,
  targetScale,
}) => {
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      className="sticky h-[85vh] flex items-start justify-center"
      style={{ top: `${index * 28}px` }}
    >
      <motion.div
        className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 origin-top overflow-hidden"
        style={{ scale }}
      >
        <div className="flex flex-col gap-4 sm:gap-6">
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <span className="text-[#D7E2EA] font-black text-[clamp(3rem,10vw,140px)] leading-none">
              {project.number}
            </span>
            <span className="uppercase tracking-widest text-[#D7E2EA] opacity-60 font-medium text-xs sm:text-sm">
              {project.category}
            </span>
            <h3 className="uppercase text-[#D7E2EA] font-medium text-xl md:text-2xl flex-1">
              {project.name}
            </h3>
            <LiveProjectButton href={project.liveUrl} />
          </div>

          <div className="grid grid-cols-[40%_60%] gap-3 sm:gap-4 items-stretch">
            <div className="flex flex-col gap-3 sm:gap-4">
              <img
                src={project.col1top}
                alt=""
                loading="lazy"
                className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
              />
              <img
                src={project.col1bottom}
                alt=""
                loading="lazy"
                className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
              />
            </div>
            <img
              src={project.col2}
              alt=""
              loading="lazy"
              className="w-full h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ProjectsSection: FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const total = projects.length;

  return (
    <section
      ref={ref}
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10"
    >
      <FadeIn
        as="h1"
        y={40}
        className="hero-heading font-black uppercase tracking-tight leading-none text-center text-[clamp(3rem,12vw,160px)] mb-16 sm:mb-20 md:mb-28 px-5 sm:px-8 md:px-10 pt-20"
      >
        Project
      </FadeIn>

      <div className="px-5 sm:px-8 md:px-10 pb-20">
        {projects.map((project, index) => {
          const start = index / total;
          const end = (index + 1) / total;
          const targetScale = 1 - (total - 1 - index) * 0.03;
          return (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              totalCards={total}
              progress={scrollYProgress}
              range={[start, end]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;
