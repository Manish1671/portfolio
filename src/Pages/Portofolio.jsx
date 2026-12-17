import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ArrowRight, Boxes, Code2, ExternalLink, Github, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import CardProject from "../components/CardProject";
import Certificate from "../components/Certificate";
import TechStackIcon from "../components/TechStackIcon";
import SectionTransition from "../components/SectionTransition";
import { certificates, projects, techStacks } from "../data/portfolioData";


// One full-width case-study block. Alternates image side for rhythm.
const CaseStudy = ({ project, index }) => {
  const reversed = index % 2 === 1;
  return (
          <div className="spotlight relative overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(145deg,rgba(13,18,44,0.92),rgba(6,8,24,0.96))] p-6 shadow-[0_28px_90px_rgba(5,8,24,0.48)] backdrop-blur-2xl md:p-8 lg:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.16),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.14),transparent_24%)]" />

            <div className="relative z-10 mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs uppercase tracking-[0.24em] text-violet-200/75">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="font-mono-code tracking-normal text-violet-300">{String(index + 1).padStart(2, "0")}</span>
                  {index === 0 ? "Featured Case Study" : "Case Study"}
                </div>
                <h3 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
                  {project.Title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {(project.Highlights || []).map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className={`grid gap-8 lg:items-center ${reversed ? "lg:grid-cols-[0.92fr_1.08fr]" : "lg:grid-cols-[1.08fr_0.92fr]"}`}>
              <div className={`group/img relative overflow-hidden rounded-[28px] border border-white/10 bg-black/25 ${reversed ? "lg:order-2" : ""}`}>
                <img
                  src={project.Img}
                  alt={project.Title}
                  className={`h-[260px] w-full ${
                    project.imageFit === "contain"
                      ? "object-contain bg-slate-950/70 p-4"
                      : "object-cover"
                  } md:h-[340px] lg:h-[420px] transition-transform duration-700 group-hover/img:scale-[1.03]`}
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030014]/60 via-transparent to-transparent" />
                {(project.category || project.impact) && (
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                    {project.category && (
                      <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-violet-200 backdrop-blur-md">
                        {project.category}
                      </span>
                    )}
                    {project.impact && (
                      <span className="font-mono-code rounded-full border border-emerald-400/25 bg-emerald-950/70 px-3 py-1 text-[0.7rem] text-emerald-200 backdrop-blur-md">
                        {project.impact}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <p className="text-base leading-8 text-slate-400 md:text-lg">
                  {project.Description}
                </p>

                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.24em] text-slate-500">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.TechStack?.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3">
                  {(project.Features || []).slice(0, 3).map((feature) => (
                    <div
                      key={feature}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-7 text-slate-300 backdrop-blur-xl"
                    >
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  {project.Link ? (
                    <a
                      href={project.Link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] px-5 py-3 text-sm font-medium text-white shadow-[0_18px_50px_rgba(99,102,241,0.24)] transition-all duration-300 hover:-translate-y-1"
                    >
                      View Project
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-500">
                      Live demo unavailable
                    </span>
                  )}

                  {project.Github?.startsWith("http") && (
                    <a
                      href={project.Github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/[0.08]"
                    >
                      <Github className="h-4 w-4" />
                      Source
                    </a>
                  )}

                  <Link
                    to={`/project/${project.id}`}
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/[0.08]"
                  >
                    Explore Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
  );
};

export default function PortfolioShowcase() {
  // With only a few projects, show every one as a full case study.
  // Once there are 4+, the first two stay large and the rest go into the filterable grid.
  const caseStudies = projects.length >= 4 ? projects.slice(0, 2) : projects;
  const gridProjects = projects.slice(caseStudies.length);
  const [filter, setFilter] = useState("All");

  const categories = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.category).filter(Boolean))],
    []
  );

  // Filtering only helps once there are enough projects to sort through
  const showFilters = projects.length >= 4 && categories.length > 2;

  // "All" skips the featured project (it is already shown above);
  // a specific category shows every match so nothing is hidden.
  const visibleProjects = useMemo(
    () =>
      filter === "All"
        ? gridProjects
        : projects.filter((p) => p.category === filter),
    [filter, gridProjects]
  );

  return (
    <SectionTransition
      className="w-full overflow-hidden bg-[#030014] px-[5%] py-20 md:px-[8%] lg:px-[10%]"
      id="Portfolio"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-violet-200 backdrop-blur-xl">
            <span className="font-mono-code text-xs text-violet-300/70">05</span>
            <Boxes className="h-4 w-4" />
            Portfolio
          </div>
          <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-semibold leading-tight text-white md:text-5xl">
            Selected work shaped like case studies, not just project cards.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-slate-400 md:text-base">
            A showcase of full-stack builds and adaptive learning platforms,
            with emphasis on practical engineering, clean architecture, and real-world impact.
          </p>
        </div>

        <div className="space-y-10">
          {caseStudies.map((project, index) => (
            <CaseStudy key={project.id} project={project} index={index} />
          ))}
        </div>

        {gridProjects.length > 0 && (
        <div className="mt-16">
          <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-200">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  More Work
                </p>
                <h3 className="text-2xl font-semibold text-white">
                  {filter === "All" ? "Supporting projects" : `${filter} projects`}
                </h3>
              </div>
            </div>

            {showFilters && (
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap gap-1 rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur-xl"
            >
              {categories.map((cat) => {
                const selected = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(cat)}
                    className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                      selected ? "text-white" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="project-filter-pill"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#6366f1]/70 to-[#a855f7]/70"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
            )}
          </div>

          <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
              <CardProject
                category={project.category}
                impact={project.impact}
                Img={project.Img}
                Title={project.Title}
                Description={project.Description}
                Link={project.Link}
                id={project.id}
                TechStack={project.TechStack}
                imageFit={project.imageFit}
              />
              </motion.div>
            ))}
            </AnimatePresence>
          </motion.div>
        </div>
        )}

        <div id="Certificates" className="mt-20 scroll-mt-28">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-200">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Credentials
              </p>
              <h3 className="text-2xl font-semibold text-white">
                Certifications and learning milestones
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {certificates.map((certificate) => (
              <Certificate
                key={`${certificate.title}-${certificate.date}`}
                title={certificate.title}
                issuer={certificate.issuer}
                date={certificate.date}
                link={certificate.link}
              />
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-200">
              <Boxes className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Stack
              </p>
              <h3 className="text-2xl font-semibold text-white">
                Tools and technologies I work with
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {techStacks.map((stack) => (
              <TechStackIcon
                key={stack.language}
                TechStackIcon={stack.icon}
                Language={stack.language}
                invert={stack.invert}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionTransition>
  );
}
