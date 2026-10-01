import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import AboutPanel from "@/components/AboutPanel";
import ExperienceList from "@/components/ExperienceList";
import LiveClock from "@/components/LiveClock";
import ProjectGrid from "@/components/ProjectGrid";
import Tagline from "@/components/Tagline";
import ThemeToggle from "@/components/ThemeToggle";
import { about, profile, projects, roles } from "@/content";
import { getFadeInProps, revealEase } from "@/lib/motion";

type Tab = "about" | "projects";

const TABS: Tab[] = ["about", "projects"];
const TAB_LABELS: Record<Tab, string> = { about: "About", projects: "Projects" };

const Index = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [tab, setTab] = useState<Tab | null>(null);

  const openMail = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${profile.email.user}@${profile.email.domain}`;
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <header className="mb-10">
          <motion.div
            className="space-y-3"
            {...getFadeInProps(prefersReducedMotion, { offset: 0, duration: 0.6 })}
          >
            <h1
              className="font-semibold leading-none tracking-tight"
              style={{ fontSize: "clamp(2.25rem, 12.5vw, 9.5rem)", marginLeft: "-0.04em" }}
            >
              {profile.name}
            </h1>
            <Tagline lead={profile.tagline} phrases={profile.phrases} />
          </motion.div>

          <ExperienceList roles={roles} />

          <motion.div {...getFadeInProps(prefersReducedMotion, { offset: 0, delay: 1, duration: 0.6 })}>
            <a
              href={`mailto:${profile.email.user}@${profile.email.domain}`}
              onClick={openMail}
              className="mb-3 block font-mono text-sm text-tertiary transition-colors duration-150 hover:text-secondary"
            >
              {profile.email.user}[at]{profile.email.domain}
            </a>
            <div className="mb-10">
              <LiveClock />
            </div>

            <div className="mb-10 flex items-center gap-6">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-tertiary transition-colors hover:text-secondary"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-tertiary transition-colors hover:text-secondary"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <ThemeToggle />
            </div>

            <nav className="flex gap-8" aria-label="Sections">
              {TABS.map((name) => {
                const active = tab === name;
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTab(active ? null : name)}
                    className={`relative text-2xl font-medium transition-colors duration-150 hover:text-foreground md:text-3xl ${
                      active ? "text-foreground" : "text-secondary"
                    }`}
                  >
                    {TAB_LABELS[name]}
                    <span
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground"
                      style={{ opacity: active ? 1 : 0, transition: "opacity 0.2s ease" }}
                    />
                  </button>
                );
              })}
            </nav>
          </motion.div>
        </header>

        <AnimatePresence mode="wait">
          {tab && (
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.35, ease: revealEase }}
            >
              {tab === "about" ? (
                <AboutPanel paragraphs={about} resume={profile.resume} />
              ) : (
                <ProjectGrid projects={projects} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Index;
