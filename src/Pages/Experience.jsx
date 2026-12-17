import React, { memo } from "react";
import { Briefcase, ExternalLink, Github } from "lucide-react";
import SectionTransition from "../components/SectionTransition";
import { experience } from "../data/portfolioData";

// Bold the key technologies inside a bullet so recruiters can skim them
const KEY_TERMS = [
  "Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma",
  "JWT authentication", "role-based authorization", "Razorpay",
  "server-side signature verification", "Docker", "GitHub Actions CI/CD", "SEO-optimized",
];
const TERM_RE = new RegExp(`(${KEY_TERMS.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");

const Emphasize = ({ text }) =>
  text.split(TERM_RE).map((part, i) =>
    KEY_TERMS.includes(part) ? (
      <span key={i} className="font-medium text-white">{part}</span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );

const ExperiencePage = () => (
  <SectionTransition id="Experience" className="px-[5%] lg:px-[10%] py-20 text-white">
    <div className="mx-auto max-w-7xl">
      <div className="mb-12 flex flex-col gap-5 text-center lg:text-left">
        <div className="mx-auto lg:mx-0 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-violet-200 backdrop-blur-xl">
          <span className="font-mono-code text-xs text-violet-300/70">02</span>
          <Briefcase className="h-4 w-4" />
          Experience
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <h2 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
            Shipping real products for real users.
          </h2>
          <p className="text-sm leading-7 text-slate-400 md:text-base lg:text-right">
            From requirements with founders to a production deploy with CI/CD, SSL and payments.
          </p>
        </div>
      </div>

      <ol className="relative space-y-8 border-l border-white/10 pl-6 md:pl-10">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            {/* Timeline dot */}
            <span className="absolute -left-[31px] top-8 flex h-4 w-4 items-center justify-center md:-left-[47px]">
              {job.current && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              )}
              <span className={`relative h-3 w-3 rounded-full ${job.current ? "bg-emerald-400" : "bg-violet-400"}`} />
            </span>

            <div className="spotlight relative overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(145deg,rgba(14,18,44,0.92),rgba(6,8,24,0.96))] p-6 shadow-[0_24px_80px_rgba(5,8,24,0.45)] md:p-8">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(52,211,153,0.10),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.12),transparent_28%)]" />

              <div className="relative z-10">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-semibold text-white md:text-2xl">{job.role}</h3>
                      {job.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-base text-violet-200">
                      {job.company}
                      {job.companyNote && <span className="text-slate-400"> · {job.companyNote}</span>}
                    </p>
                  </div>
                  <span className="font-mono-code inline-flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-7 text-slate-400 md:text-base">
                      <span className="mt-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r from-[#6366f1] to-[#a855f7]" />
                      <span><Emphasize text={point} /></span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  {job.link && (
                    <a
                      href={job.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] px-4 py-2 text-sm font-medium text-white shadow-[0_14px_35px_rgba(99,102,241,0.22)] transition-all duration-200 hover:-translate-y-0.5"
                    >
                      Visit live site
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {job.github && (
                    <a
                      href={job.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition-all duration-200 hover:border-violet-400/30 hover:bg-white/[0.08]"
                    >
                      <Github className="h-4 w-4" />
                      Source
                    </a>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </SectionTransition>
);

export default memo(ExperiencePage);
