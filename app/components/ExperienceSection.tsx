import { Download } from "@carbon/icons-react";
import type { CSSProperties } from "react";
import asurraaLogo from "../assets/experience/asurraa.webp?no-inline";
import krubkrongLogo from "../assets/experience/krubkrong.webp?no-inline";
import lynqifyLogo from "../assets/experience/lynqify.webp?no-inline";
import tenboxLogo from "../assets/experience/tenbox.webp?no-inline";
import resumePdf from "../assets/sovann-en-resume.pdf?no-inline";
import { getPortfolioContent } from "../data/portfolio";
import { useLocale } from "../lib/i18n";

const experienceLogos = {
  asurraa: asurraaLogo,
  krubkrong: krubkrongLogo,
  lynqify: lynqifyLogo,
  tenbox: tenboxLogo,
};

export function ExperienceSection() {
  const locale = useLocale();
  const { title, educationHeading, entries, education, skills, resume } =
    getPortfolioContent(locale).experience;

  const resumeActionContent = (
    <>
      <span>{resume.actionLabel}</span>
      <Download size={16} aria-hidden="true" />
    </>
  );

  return (
    <section
      id="experience"
      tabIndex={-1}
      className="scroll-mt-14 border-b border-line"
    >
      <div className="chapter-shell">
        <h2 className="chapter-title" data-story-enter="reveal">
          {title}
        </h2>

        <div className="mt-10 grid gap-y-12 lg:mt-14 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-x-16">
          <ol className="experience-list divide-y divide-line border-y border-line">
            {entries.map((job, index) => {
              const details = (
                <>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3
                      lang="en"
                      className="text-xl font-semibold tracking-[-0.025em]"
                    >
                      {job.company}
                    </h3>
                    <p className="tabular text-sm text-muted">{job.dates}</p>
                  </div>
                  <p className="mt-2 text-sm font-medium">{job.role}</p>
                  <p className="experience-summary mt-2 max-w-prose text-sm leading-relaxed text-muted">
                    {job.summary}
                  </p>
                </>
              );

              return (
                <li
                  key={`${job.companyId}-${job.dates}`}
                  className="experience-entry"
                  data-company={job.companyId}
                  data-story-enter="stagger"
                  style={{ "--enter-order": index } as CSSProperties}
                >
                  <div className="py-5">{details}</div>
                  <div className="experience-wipe" aria-hidden="true" inert>
                    <div className="experience-reveal">
                      <div className="experience-reveal-content py-5">
                        {details}
                        <img
                          className="experience-logo"
                          src={experienceLogos[job.companyId]}
                          alt=""
                          width={144}
                          height={144}
                          loading="eager"
                          decoding="sync"
                        />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="space-y-8">
            <div
              data-story-enter="stagger"
              style={{ "--enter-order": 1 } as CSSProperties}
            >
              <h3 className="label">{educationHeading}</h3>
              <ul className="mt-3 space-y-4">
                {education.map((item) => (
                  <li key={item.school}>
                    <p className="text-sm font-medium">{item.program}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {item.school} · {item.dates}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <dl
              className="space-y-4"
              data-story-enter="stagger"
              style={{ "--enter-order": 2 } as CSSProperties}
            >
              {skills.map((item) => (
                <div key={item.label}>
                  <dt className="label">{item.label}</dt>
                  <dd className="mt-1 whitespace-pre-line text-sm leading-relaxed text-muted">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div
              className="no-print"
              data-story-enter="stagger"
              style={{ "--enter-order": 3 } as CSSProperties}
            >
              <h3 className="label">{resume.label}</h3>
              <div className="mt-3">
                <a
                  href={resumePdf}
                  download={resume.fileName}
                  type="application/pdf"
                  aria-label={resume.ariaLabel}
                  className="wipe-btn"
                >
                  <span className="wipe-btn-base">{resumeActionContent}</span>
                  <span className="wipe-btn-wipe" aria-hidden="true" inert>
                    <span className="wipe-btn-reveal">
                      <span className="wipe-btn-reveal-content">
                        {resumeActionContent}
                      </span>
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
