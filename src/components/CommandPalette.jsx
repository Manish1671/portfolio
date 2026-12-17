import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Award,
  Briefcase,
  Boxes,
  Copy,
  CornerDownLeft,
  FileText,
  Github,
  GraduationCap,
  Home,
  Linkedin,
  Mail,
  Search,
  Sparkles,
  User,
  Wrench,
} from "lucide-react";
import { profile, projects } from "../data/portfolioData";

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const openUrl = (url) => window.open(url, "_blank", "noopener,noreferrer");

// Lets other components (e.g. the navbar button) open the palette
export const openCommandPalette = () =>
  window.dispatchEvent(new CustomEvent("open-command-palette"));

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const navigate = useNavigate();

  const commands = useMemo(
    () => [
      { group: "Navigate", label: "Home", icon: Home, run: () => scrollTo("Home") },
      { group: "Navigate", label: "About me", icon: User, run: () => scrollTo("About") },
      { group: "Navigate", label: "Experience", icon: Briefcase, run: () => scrollTo("Experience") },
      { group: "Navigate", label: "Skills & achievements", icon: Wrench, run: () => scrollTo("Skills") },
      { group: "Navigate", label: "Education", icon: GraduationCap, run: () => scrollTo("Education") },
      { group: "Navigate", label: "Projects", icon: Boxes, run: () => scrollTo("Portfolio") },
      { group: "Navigate", label: "Certificates", icon: Award, run: () => scrollTo("Certificates") },
      { group: "Navigate", label: "Contact", icon: Mail, run: () => scrollTo("Contact") },
      ...projects.map((p) => ({
        group: "Projects",
        label: p.Title,
        hint: p.TechStack?.join(" · "),
        icon: Sparkles,
        run: () => navigate(`/project/${p.id}`),
      })),
      {
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setToast("Email copied to clipboard");
          } catch {
            window.location.href = `mailto:${profile.email}`;
          }
        },
        keepOpen: true,
      },
      { group: "Actions", label: "Download CV", icon: FileText, run: () => openUrl(profile.resumeLink) },
      { group: "Actions", label: "Open GitHub", icon: Github, run: () => openUrl(profile.github) },
      { group: "Actions", label: "Open LinkedIn", icon: Linkedin, run: () => openUrl(profile.linkedin) },
    ],
    [navigate]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.hint ?? ""} ${c.group}`.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const runCommand = useCallback(
    (cmd) => {
      if (!cmd) return;
      if (!cmd.keepOpen) close();
      // Let the close animation start before scrolling
      setTimeout(() => cmd.run(), cmd.keepOpen ? 0 : 120);
    },
    [close]
  );

  // Global shortcut: Ctrl/Cmd + K, or "/" when not typing
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "/" && !typing && !open) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 20);
  }, [open]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  // Keep the highlighted row in view
  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runCommand(filtered[active]);
    } else if (e.key === "Escape") {
      close();
    }
  };

  let lastGroup = null;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[10000] flex items-start justify-center bg-[#030014]/70 px-4 pt-[14vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              className="w-full max-w-xl overflow-hidden rounded-[24px] border border-white/10 bg-[#0a0d24]/95 shadow-[0_30px_120px_rgba(76,29,149,0.35)] backdrop-blur-2xl"
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
                <Search className="h-5 w-5 text-violet-300" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onInputKey}
                  placeholder="Search sections, projects, actions…"
                  className="w-full bg-transparent text-base text-white placeholder:text-slate-500 focus:outline-none"
                  aria-label="Search commands"
                />
                <kbd className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[0.7rem] text-slate-400">
                  Esc
                </kbd>
              </div>

              <ul ref={listRef} className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
                {filtered.length === 0 && (
                  <li className="px-4 py-8 text-center text-sm text-slate-500">
                    No results for “{query}”
                  </li>
                )}
                {filtered.map((cmd, i) => {
                  const showGroup = cmd.group !== lastGroup;
                  lastGroup = cmd.group;
                  const Icon = cmd.icon;
                  const isActive = i === active;
                  return (
                    <React.Fragment key={`${cmd.group}-${cmd.label}`}>
                      {showGroup && (
                        <li className="px-3 pb-1 pt-3 text-[0.68rem] uppercase tracking-[0.24em] text-slate-500">
                          {cmd.group}
                        </li>
                      )}
                      <li
                        data-index={i}
                        role="option"
                        aria-selected={isActive}
                        onMouseMove={() => setActive(i)}
                        onClick={() => runCommand(cmd)}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                          isActive ? "bg-gradient-to-r from-[#6366f1]/25 to-[#a855f7]/15 text-white" : "text-slate-300"
                        }`}
                      >
                        <span className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border ${isActive ? "border-violet-400/40 bg-violet-400/10 text-violet-200" : "border-white/10 bg-white/5 text-slate-400"}`}>
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">{cmd.label}</span>
                          {cmd.hint && <span className="block truncate text-xs text-slate-500">{cmd.hint}</span>}
                        </span>
                        {isActive && <CornerDownLeft className="h-4 w-4 text-violet-300" />}
                      </li>
                    </React.Fragment>
                  );
                })}
              </ul>

              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-[0.7rem] text-slate-500">
                <span>↑ ↓ to move · Enter to select</span>
                <span>Ctrl / ⌘ + K</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="fixed bottom-6 left-1/2 z-[10001] -translate-x-1/2 rounded-full border border-emerald-400/30 bg-[#06130f]/90 px-4 py-2 text-sm text-emerald-200 backdrop-blur-xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandPalette;
