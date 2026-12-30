import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Linkedin, Mail } from "lucide-react";

import {
  leadership2025, operations2025, ambassadors2025,
  leadership2026, operations2026, ambassadors2026,
  leadershipSpring2027, operationsSpring2027, ambassadorsSpring2027,
  advisor, type Officer,
} from "../lib/board-roster";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

function OfficerCard({ officer, index }: { officer: Officer; index: number }) {
  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="flex flex-col group bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all duration-300"
    >
      {/* Photo */}
      <div className="w-full aspect-square overflow-hidden bg-[#fdf4ee] relative">
        {officer.image ? (
          <img
            src={officer.image}
            alt={officer.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-[#114634]" aria-label={officer.name}>
            {officer.name.split(" ").map(part => part[0]).join("")}
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        {/* Name */}
        <h3 className="text-base font-bold text-foreground leading-snug mb-1">
          {officer.name}
        </h3>

        {/* Role */}
        <p style={{ fontFamily: "'Fira Code', monospace" }} className="text-[0.62rem] text-[#EC7524] mb-1 leading-tight">
          role = "{officer.title}"
        </p>

        {/* Class year */}
        {officer.classYear && (
          <p className="text-[0.72rem] text-muted-foreground mb-2">{officer.classYear}</p>
        )}

        {/* Bio */}
        {officer.bio && (
          <p className="text-[0.78rem] text-foreground/70 leading-relaxed mb-3 flex-1">{officer.bio}</p>
        )}

        {/* LinkedIn + intern logo row, email chip */}
        <div className="mt-auto flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            {officer.linkedinUrl && (
              <a
                href={officer.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#114634] hover:bg-[#0d3528] text-white transition-colors duration-200 shadow-sm"
                aria-label={`${officer.name} on LinkedIn`}
              >
                <Linkedin size={17} strokeWidth={2} />
              </a>
            )}
            {officer.internLogo && (
              <div className={`${officer.internBadgeClass ?? "w-9 h-9"} rounded-xl bg-white border border-border shadow-sm flex items-center justify-center overflow-hidden`} title={officer.internCompany}>
                <img src={officer.internLogo} alt={officer.internCompany} className={officer.internLogoClass ?? `object-contain ${officer.internLogoZoom ? "w-8 h-8" : "w-6 h-6"}`} />
              </div>
            )}
          </div>
          {officer.emailUrl && (
            <a
              href={officer.emailUrl}
              className="group/email inline-flex w-full items-start gap-2 rounded-xl border border-[#114634]/12 bg-[#f7f7f7] px-2.5 py-2 text-[0.68rem] font-medium leading-snug text-[#114634] transition-colors hover:border-[#114634]/25 hover:bg-[#114634]/5"
              aria-label={`Email ${officer.name}`}
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#114634]/10 text-[#114634] transition-colors group-hover/email:bg-[#114634]/15">
                <Mail size={13} strokeWidth={2.2} />
              </span>
              <span className="min-w-0 break-words [overflow-wrap:anywhere] pt-0.5">
                {officer.emailUrl.replace("mailto:", "")}
              </span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-10">
      <p style={{ fontFamily: "'Fira Code', monospace" }} className="text-[#EC7524]/70 text-xs mb-2 tracking-wide">
        // {label.toLowerCase()}
      </p>
      <h2 className="text-3xl md:text-4xl font-bold text-foreground" style={{ fontFamily: "'Fira Code', monospace" }}>
        <span className="text-foreground/25">&lt;</span>
        <span> {title} </span>
        <span className="text-foreground/25">/&gt;</span>
      </h2>
      <div className="mt-4 h-1 w-16 bg-primary rounded-full" />
    </div>
  );
}

const YEARS = ["2025", "2026 - 2027"] as const;
type Year = typeof YEARS[number];
const SEMESTERS = ["Fall 2026", "Spring 2027"] as const;
type Semester = typeof SEMESTERS[number];

const rosters = {
  "2025 - 2026": { leadership: leadership2025, operations: operations2025, ambassadors: ambassadors2025 },
  "Fall 2026": { leadership: leadership2026, operations: operations2026, ambassadors: ambassadors2026 },
  "Spring 2027": { leadership: leadershipSpring2027, operations: operationsSpring2027, ambassadors: ambassadorsSpring2027 },
};

export default function Board() {
  const [activeYear, setActiveYear] = useState<Year>("2026 - 2027");
  const [selectedSemester, setSelectedSemester] = useState<Semester>("Spring 2027");
  const activeSemester = activeYear === "2025" ? "2025 - 2026" : selectedSemester;
  const reduceMotion = useReducedMotion();
  const { leadership, operations, ambassadors } = rosters[activeSemester];

  return (
    <div className="min-h-screen bg-background w-full">
      {/* Hero */}
      <section className="relative bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
        <div className="relative container mx-auto px-6 py-24 md:py-32 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6" style={{ fontFamily: "'Fira Code', monospace" }}>
              <span className="text-white/30">&lt;</span>
              <span className="text-white"> Meet The Board </span>
              <span className="text-white/30">/&gt;</span>
            </h1>
            <p className="text-white/75 text-lg md:text-xl max-w-3xl leading-relaxed">
              Built By Students. Driven By Community. Here To Make Sure You Secure "The Bag"!!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Academic year and semester selectors */}
      <div data-no-glow className="mx-auto flex w-full max-w-[440px] flex-col gap-8 px-6 pt-12 pb-8 md:pt-14 md:pb-10">
        <div className="flex flex-col gap-3">
          <p id="board-academic-year-label" className="text-center text-sm font-semibold text-[#114634]">Academic year</p>
          <div role="group" aria-labelledby="board-academic-year-label" className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#114634]/10 bg-[#f3f5f4] p-1.5">
            {YEARS.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setActiveYear(year)}
                aria-pressed={activeYear === year}
                className={`min-h-11 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114634] ${
                  activeYear === year
                    ? "bg-[#fff0e4] text-[#8a3907] ring-1 ring-[#EC7524]/60 shadow-[0_0_10px_rgba(236,117,36,0.22)]"
                    : "text-[#114634] hover:bg-white"
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
        {activeYear === "2026 - 2027" && (
          <div className="flex flex-col gap-2">
            <p id="board-semester-label" className="text-center text-sm font-semibold text-[#114634]">Semester</p>
            <div role="group" aria-labelledby="board-semester-label" className="grid grid-cols-2 border-b border-[#114634]/15">
              {SEMESTERS.map((semester) => (
                <button
                  key={semester}
                  type="button"
                  onClick={() => setSelectedSemester(semester)}
                  aria-pressed={selectedSemester === semester}
                  className={`min-h-12 -mb-px border-b-[3px] px-2 py-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114634] ${
                    selectedSemester === semester
                      ? "border-[#EC7524] font-bold text-[#114634]"
                      : "border-transparent font-medium text-[#114634]/65 hover:text-[#114634] hover:bg-[#114634]/5"
                  }`}
                >
                  {semester}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {activeSemester === "Spring 2027" && (
        <section className="container mx-auto mt-8 mb-4 max-w-6xl px-6 md:mt-10 md:mb-5" aria-labelledby="official-board-notice">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-2xl border border-[#114634]/20 bg-white px-5 py-6 shadow-[0_3px_12px_rgba(17,70,52,0.06)] before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-[#EC7524] before:content-[''] sm:px-8 sm:py-7 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-8"
          >
            <h2 id="official-board-notice" className="text-xl font-bold leading-snug text-[#114634]">
              Official Spring 2027 Executive Board
            </h2>
            <p className="mt-3 text-base leading-7 text-[#3d4b43] lg:col-span-2">
              This roster records ColorStack UTD's executive leadership for the Spring 2027 semester. Previous leadership rosters remain available in the semester archive.
            </p>
            <p className="mt-3 text-base leading-7 text-[#3d4b43] lg:col-span-2">
              If someone claims to hold a current leadership position and their name or title does not appear on this roster, <strong>they're lying to you for aura points.</strong> Self-appointed titles, fabricated leadership positions, and unauthorized claims of Executive Board membership carry no legitimacy and will not be recognized by ColorStack UTD under any circumstances.
            </p>
            <p className="mt-3 text-base leading-7 text-[#3d4b43] lg:col-span-2">
              To verify an official position or request a correction, please contact our Faculty Advisor,{" "}
              <a className="font-semibold text-[#114634] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114634]" href="mailto:ravip@utdallas.edu">Dr. Ravi Prakash</a>.
            </p>
            <div className="mt-4 inline-flex flex-col items-center gap-1 text-[#114634] lg:col-start-2 lg:row-start-1 lg:mt-0 lg:self-start">
              <span className="rounded-full border border-[#114634]/15 bg-[#114634]/5 px-3 py-1.5 text-sm font-medium">Last updated</span>
              <time className="text-xs" dateTime="2026-12-29">December 29, 2026</time>
            </div>
          </motion.div>
        </section>
      )}

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Leadership */}
        <section className="py-20 border-b border-border">
          <SectionHeading label="Executive Leadership" title="Leadership" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
            {leadership.map((officer, idx) => (
              <OfficerCard key={officer.name} officer={officer} index={idx} />
            ))}
          </div>
        </section>

        {/* Operations & Outreach */}
        <section className="py-20 border-b border-border">
          <SectionHeading label="Operations & Outreach" title="Operations Team" />
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {operations.map((officer, idx) => (
              <OfficerCard key={officer.name} officer={officer} index={idx} />
            ))}
          </div>
        </section>

        {/* Ambassadors */}
        <section className="py-20 border-b border-border">
          <SectionHeading label="Community" title="Ambassadors" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
            {ambassadors.map((amb, idx) => (
              <motion.div
                key={amb.name}
                custom={idx}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="flex flex-col group bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-full aspect-square overflow-hidden relative">
                  <img
                    src={amb.image}
                    alt={amb.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
                </div>
                <div className="p-3 flex flex-col">
                  <p className="text-[0.6rem] font-bold tracking-widest text-primary uppercase mb-1">
                    {amb.title ?? "Ambassador"}
                  </p>
                  <p className="font-semibold text-foreground text-sm leading-snug mb-2">
                    {amb.name}
                  </p>
                  <div className="flex items-center gap-2">
                    {amb.linkedinUrl && (
                      <a
                        href={amb.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#114634] hover:bg-[#0d3528] text-white transition-colors duration-200 shadow-sm"
                        aria-label={`${amb.name} on LinkedIn`}
                      >
                        <Linkedin size={15} strokeWidth={2} />
                      </a>
                    )}
                    {amb.internLogo && (
                      <div className={`${amb.internBadgeClass ?? "w-8 h-8"} rounded-xl bg-white border border-border shadow-sm flex items-center justify-center overflow-hidden`} title={amb.internCompany}>
                        <img src={amb.internLogo} alt={amb.internCompany} className={amb.internLogoClass ?? `object-contain ${amb.internLogoZoom ? "w-7 h-7" : "w-5 h-5"}`} />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Faculty Advisor */}
        <section className="py-20">
          <SectionHeading label="Faculty" title="Faculty Advisor" />
          <div className="max-w-xs">
            <OfficerCard officer={advisor} index={0} />
          </div>
        </section>
      </div>
    </div>
  );
}
