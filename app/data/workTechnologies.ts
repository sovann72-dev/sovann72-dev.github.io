import mobxLogo from "../assets/skills/mobx.png?no-inline";
import reactRouterLogo from "../assets/skills/react-router.svg?no-inline";
import { RESUME_SKILLS, type ResumeSkillName } from "./resumeSkills";

const additionalLogos = {
  MobX: mobxLogo,
  "React Router": reactRouterLogo,
};

type WorkTechnologyName = ResumeSkillName | keyof typeof additionalLogos;
type WorkTechnologyLogo = { src: string } | { spriteCol: number; spriteRow: number };

export const WORK_TECHNOLOGY_LOGOS = new Map<string, WorkTechnologyLogo>([
  ...RESUME_SKILLS.map(({ name, spriteCol, spriteRow }) => [
    name,
    { spriteCol, spriteRow },
  ] as const),
  ...Object.entries(additionalLogos).map(([name, src]) => [name, { src }] as const),
]);

const mobileAppStack = ["Flutter"] as const;

export const WORK_TECHNOLOGIES: Partial<Record<string, readonly WorkTechnologyName[]>> = {
  osia: ["Next.js", "shadcn/ui", "Zustand", "NextAuth"],
  lefut: ["Flutter", "Supabase"],
  "bus-system": ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Redis"],
  lynqify: ["React", "React Router", "MobX", "shadcn/ui", "TypeScript", "Tiptap"],
  tenbox: ["Flutter", "Next.js", "Tailwind CSS", "NestJS"],
  krubkrong: ["React", "Mantine UI", "TanStack Query", "Zustand", "NestJS"],
  "k-inspector-app": mobileAppStack,
  "wmc-app": mobileAppStack,
};
