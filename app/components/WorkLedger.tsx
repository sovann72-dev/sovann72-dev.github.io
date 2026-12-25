import type { CSSProperties } from "react";
import krubkrongLogo from "../assets/experience/krubkrong.webp?no-inline";
import lynqifyLogo from "../assets/experience/lynqify.webp?no-inline";
import tenboxLogo from "../assets/experience/tenbox.webp?no-inline";
import { getPortfolioContent } from "../data/portfolio";
import { RESUME_SKILLS_SHEET_COLOR_URL } from "../data/resumeSkills";
import { WORK_TECHNOLOGIES, WORK_TECHNOLOGY_LOGOS } from "../data/workTechnologies";
import { useLocale } from "../lib/i18n";

const experienceImages = `${import.meta.env.BASE_URL}images/experience`;
const workLogos: Partial<Record<string, string>> = {
  osia: `${experienceImages}/osia.svg`,
  lynqify: lynqifyLogo,
  tenbox: tenboxLogo,
  krubkrong: krubkrongLogo,
  "k-inspector-app": `${experienceImages}/k-cement.webp`,
  "wmc-app": `${experienceImages}/wmc.webp`,
};
const workInitials: Partial<Record<string, string>> = {
  lefut: "LF",
  "bus-system": "BS",
};

export function WorkLedger() {
  const locale = useLocale();
  const work = getPortfolioContent(locale).work;

  return (
    <section
      id="work"
      tabIndex={-1}
      className="work-chapter scroll-mt-14 border-b border-line"
    >
      <div className="chapter-shell">
        <h2 className="chapter-title" data-story-enter>
          {work.title}
        </h2>

        {work.entries.length ? (
          <ul className="mt-10 grid gap-y-8 md:grid-cols-2 md:gap-x-16 md:gap-y-10 lg:mt-14">
            {work.entries.map((entry, index) => {
              const logo = workLogos[entry.id];
              const technologies = WORK_TECHNOLOGIES[entry.id];
              const details = (
                <div className="work-card-content flex min-w-0 flex-1 flex-col pt-5">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <span
                      aria-hidden="true"
                      className="work-card-logo grid size-14 shrink-0 grid-cols-1 grid-rows-1 place-items-center overflow-hidden border border-line bg-surface text-sm font-semibold text-fg"
                    >
                      {logo ? (
                        <img
                          src={logo}
                          alt=""
                          width={56}
                          height={56}
                          loading="lazy"
                          className={`size-full object-contain p-1.5 ${entry.id === "lynqify" ? "bg-[#102f5b]" : "bg-white"}`}
                        />
                      ) : (
                        workInitials[entry.id] ?? entry.title.slice(0, 1)
                      )}
                    </span>
                    <div className="min-w-0">
                      <h3
                        lang="en"
                        className="text-xl leading-tight font-semibold tracking-[-0.025em] text-fg"
                      >
                        {entry.title}
                      </h3>
                      <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted">
                        {entry.summary}
                      </p>
                      {technologies && (
                        <ul
                          role="list"
                          aria-label={work.technologyStackLabel}
                          className="work-card-stack mt-3 flex flex-wrap gap-1.5"
                          style={{
                            "--work-tech-sheet": `url(${RESUME_SKILLS_SHEET_COLOR_URL})`,
                          } as CSSProperties}
                        >
                          {technologies.map((technology) => {
                            const technologyLogo = WORK_TECHNOLOGY_LOGOS.get(technology);
                            if (!technologyLogo) return null;
                            const monochrome = technology === "shadcn/ui" || technology === "Tiptap";

                            return (
                              <li key={technology} lang="en" className="size-7 border border-line">
                                {"src" in technologyLogo ? (
                                  <img
                                    src={technologyLogo.src}
                                    alt={technology}
                                    title={technology}
                                    width={28}
                                    height={28}
                                    loading="lazy"
                                    className="work-tech-logo block size-full object-contain p-1"
                                  />
                                ) : (
                                  <span
                                    role="img"
                                    aria-label={technology}
                                    title={technology}
                                    className={`work-tech-logo work-tech-logo--sprite block size-full${monochrome ? " work-tech-logo--light" : ""}`}
                                    style={{
                                      "--work-tech-col": technologyLogo.spriteCol,
                                      "--work-tech-row": technologyLogo.spriteRow,
                                    } as CSSProperties}
                                  />
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </div>
                  {entry.image && (
                    <div className="mt-auto pt-4">
                      <div className="aspect-video overflow-hidden border border-line bg-surface">
                        <img
                          src={entry.image.src}
                          alt={entry.image.alt}
                          loading="lazy"
                          className="size-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );

              return (
                <li
                  key={entry.id}
                  className="work-card flex min-w-0 flex-col border-t border-line"
                  style={{ "--work-card-order": index % 2 } as CSSProperties}
                  data-project={entry.id}
                  data-story-enter
                >
                  {details}
                  <div className="work-card-wipe" aria-hidden="true" inert>
                    {details}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-5 text-base text-muted">{work.emptyState}</p>
        )}
      </div>
    </section>
  );
}
