import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import AboutPanel from "@/components/AboutPanel";
import ExperienceList from "@/components/ExperienceList";
import LiveClock from "@/components/LiveClock";
import ProjectGrid from "@/components/ProjectGrid";
import Tagline from "@/components/Tagline";
import ThemeToggle from "@/components/ThemeToggle";
import { about, profile, projects, roles } from "@/content";
import { getFadeInProps } from "@/lib/motion";

type Tab = "about" | "projects";

const TABS: Tab[] = ["about", "projects"];
const TAB_LABELS: Record<Tab, string> = { about: "About", projects: "Projects" };

const Index = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [tab, setTab] = useState<Tab | null>(null);
  // `tab` is what the user picked; `shown` is what is rendered. They only differ while the
  // current panel is fading out, after which the new panel is mounted and fades in.
  const [shown, setShown] = useState<Tab | null>(null);

  const selectTab = (next: Tab | null) => {
    setTab(next);
    if (shown === null) setShown(next);
  };

  const openMail = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${profile.email.user}@${profile.email.domain}`;
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-[1600px] px-6 pb-12 pt-16 md:pb-16 md:pt-24 xl:pl-[15.8vw] xl:pr-8">
        <header className="mb-10">
          <motion.div
            className="space-y-2"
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
                    onClick={() => selectTab(active ? null : name)}
                    className={`relative text-xl font-medium transition-colors duration-150 hover:text-foreground md:text-2xl ${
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

        {/* The fade is plain CSS (see .panel-in / .panel-out in index.css) on purpose: framer's
            opacity animations run on the Web Animations API and leave a one-frame glitch at the
            end of each fade (old panel pops back to full opacity, new panel dips to 0). */}
        {shown && (
          <div
            key={shown}
            className={tab === shown ? "panel-in" : "panel-out"}
            onAnimationEnd={(e) => {
              if (e.target === e.currentTarget && tab !== shown) setShown(tab);
            }}
          >
            {shown === "about" ? (
              <AboutPanel paragraphs={about} resume={profile.resume} />
            ) : (
              <ProjectGrid projects={projects} />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
