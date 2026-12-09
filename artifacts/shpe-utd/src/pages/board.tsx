import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Linkedin, Mail } from "lucide-react";

import logoBoA from "@assets/company_boa.svg";
import logoCodePath from "@assets/company_codepath.webp";
import logoCiti from "@assets/company_citi.png";
import logoJPMC from "@assets/company_jpmc.jpg";
import logoJnJ from "@assets/company_jnj.png";
import logoPurdue from "@assets/company_purdue.jpg";
import logoEA from "@assets/company_ea.svg";
import logoStellantis from "@assets/company_stellantis.png";
import logoMicrosoft from "@assets/company_microsoft.png";
import logoCapitalOne from "@assets/company_capital_one.png";
import logoCloudflare from "@assets/company_cloudflare2.png";
import logoDatadog from "@assets/company_datadog.svg";

import hajarImg from "@assets/Hajar_Abdulkadir_1778782883426.jpg";
import oluwadamilareImg from "@assets/Oluwadamilare_Sunmola_1778782883429.jpg";
import michaelImg from "@assets/Michael_Katongole_1778782883428.png";
import ramziImg from "@assets/Ramzi_Burhan_1778782883429.jpg";
import marwanImg from "@assets/Marwan_Hegazy_1778782883427.jpg";
import nohaImg from "@assets/Noha_Markose_1778782883428.jpg";
import akramImg from "@assets/Akram_Hassen_1778782883426.jpg";
import musaImg from "@assets/Musa_Mudesir_1778782883428.jpg";
import nadirImg from "@assets/Nadir_Muktar_1778782883428.jpg";
import joseImg from "@assets/Jose_Rogel_1778782883427.png";
import timageImg from "@assets/Timage_Abubaker_1778782883430.jpg";
import hassetImg from "@assets/Hasset_Getachew_1778782883426.jpg";
import raviImg from "@assets/Ravi_Prakash_1778782883429.jpg";
import rodolfoImg from "@assets/Rodolfo_Gonzalez.jpg";
import damianImg from "@assets/Damian_Aguilar.jpg";
import mamoudouImg from "@assets/Mamoudou_Balde.jpg";
import anthonioImg from "@assets/Anthonio_Odonkor.jpg";
import elizabethImg from "@assets/Elizabeth_Gonzalez.jpg";
import mayowaImg from "@assets/Mayowa_Akinyede.png";
import ugonnaImg from "@assets/Ugonna_Anyalemechi.png";
import alejandroImg from "@assets/Alejandro_Gomez_De_Mendieta.jpg";
import leilaImg from "@assets/Leila_Igwegbe.jpg";
import ahmedImg from "@assets/Ahmed_Izzeldin_Ahmed.png";
import salamotImg from "@assets/Salamot_Fakoya.webp";

interface Officer {
  name: string;
  title: string;
  image: string;
  classYear?: string;
  bio?: string;
  linkedinUrl?: string;
  emailUrl?: string;
  internLogo?: string;
  internCompany?: string;
  internLogoZoom?: boolean;
  internLogoClass?: string;
  internBadgeClass?: string;
}

interface Ambassador {
  name: string;
  title?: string;
  image: string;
  linkedinUrl?: string;
  internLogo?: string;
  internCompany?: string;
  internLogoZoom?: boolean;
  internLogoClass?: string;
  internBadgeClass?: string;
}

// ── 2025 – 2026 ─────────────────────────────────────────────────────────────

const leadership2025: Officer[] = [
  { name: "Hajar Abdulkadir", title: "Co-President", image: hajarImg, linkedinUrl: "https://www.linkedin.com/in/hajarabdulkadir/" },
  { name: "Oluwadamilare Sunmola", title: "Co-President", image: oluwadamilareImg, linkedinUrl: "https://www.linkedin.com/in/oluwadamilare-sunmola/" },
  { name: "Michael Katongole", title: "Vice President", image: michaelImg, linkedinUrl: "https://www.linkedin.com/in/michael-k-65b1a8222/" },
  { name: "Ramzi Burhan", title: "Treasurer", image: ramziImg, linkedinUrl: "https://www.linkedin.com/in/ramziburhan/" },
  { name: "Marwan Hegazy", title: "Secretary", image: marwanImg, linkedinUrl: "https://www.linkedin.com/in/marwan-hegazy/" },
];

const operations2025: Officer[] = [
  { name: "Noha Markose", title: "Public Communications", image: nohaImg, linkedinUrl: "https://www.linkedin.com/in/nohamarkose/" },
  { name: "Akram Hassen", title: "Academic & Career Chair", image: akramImg, linkedinUrl: "https://www.linkedin.com/in/akram-hassen/" },
  { name: "Musa Mudesir", title: "Corporate & Outreach", image: musaImg, linkedinUrl: "https://www.linkedin.com/in/musamudesir/" },
];

const ambassadors2025: Ambassador[] = [
  { name: "Jose Rogel", image: joseImg, linkedinUrl: "https://www.linkedin.com/in/jose-rogel/" },
  { name: "Timage Abubaker", image: timageImg, linkedinUrl: "https://www.linkedin.com/in/timage-abubakar/" },
  { name: "Rodolfo Gonzalez", image: rodolfoImg, linkedinUrl: "https://www.linkedin.com/in/rjgx/" },
  { name: "Hasset Getachew", image: hassetImg, linkedinUrl: "https://www.linkedin.com/in/hassetgetachew/" },
  { name: "Damian Aguilar", image: damianImg, linkedinUrl: "https://www.linkedin.com/in/damianaguilar2004/" },
  { name: "Mamoudou Balde", image: mamoudouImg, linkedinUrl: "https://www.linkedin.com/in/m-balde/" },
  { name: "Nadir Muktar", image: nadirImg, linkedinUrl: "https://www.linkedin.com/in/nadirmuktar/" },
];

// ── 2026 – 2027 ─────────────────────────────────────────────────────────────

const leadership2026: Officer[] = [
  { name: "Michael Katongole", title: "President", image: michaelImg, linkedinUrl: "https://www.linkedin.com/in/michael-k-65b1a8222/", internLogo: logoCiti, internCompany: "Citi" },
  { name: "Jose Rogel", title: "Vice President", image: joseImg, linkedinUrl: "https://www.linkedin.com/in/jose-rogel/", internLogo: logoCloudflare, internCompany: "Cloudflare", internLogoZoom: true },
  { name: "Leila Igwegbe", title: "Product Manager", image: leilaImg, linkedinUrl: "https://www.linkedin.com/in/leila-igwegbe/", internLogo: logoDatadog, internCompany: "Datadog", internLogoZoom: true },
  { name: "Hajar Abdulkadir", title: "Founder", image: hajarImg, linkedinUrl: "https://www.linkedin.com/in/hajarabdulkadir/", internLogo: logoJPMC, internCompany: "JPMC", internLogoZoom: true },
  { name: "Oluwadamilare Sunmola", title: "Founder", image: oluwadamilareImg, linkedinUrl: "https://www.linkedin.com/in/oluwadamilare-sunmola/", internLogo: logoCapitalOne, internCompany: "Capital One", internLogoZoom: true },
];

const operations2026: Officer[] = [
  { name: "Hasset Getachew", title: "Treasurer", image: hassetImg, linkedinUrl: "https://www.linkedin.com/in/hassetgetachew/", internLogo: logoCodePath, internCompany: "TIP Fellow @ CodePath", internLogoZoom: true },
  { name: "Timage Abubaker", title: "Public Communications", image: timageImg, linkedinUrl: "https://www.linkedin.com/in/timage-abubakar/", internLogo: logoBoA, internCompany: "Bank of America", internBadgeClass: "w-16 h-9", internLogoClass: "w-full h-full object-contain" },
  { name: "Anthonio Odonkor", title: "Corporate & Outreach Director", image: anthonioImg, linkedinUrl: "https://www.linkedin.com/in/anthonio-odonkor-795315359/", internLogo: logoCodePath, internCompany: "TIP Fellow @ CodePath", internLogoZoom: true },
  { name: "Mayowa Akinyede", title: "Tech Coordinator", image: mayowaImg, linkedinUrl: "https://www.linkedin.com/in/mayowa-akinyede-cs/", internLogo: logoEA, internCompany: "EA Sports", internLogoZoom: true },
  { name: "Alejandro Gomez De Mendieta", title: "Tech Coordinator", image: alejandroImg, linkedinUrl: "https://www.linkedin.com/in/alejandro-gomez-de-mendieta/", internLogo: logoPurdue, internCompany: "Purdue", internLogoZoom: true },
  { name: "Noha Markose", title: "Historian", image: nohaImg, linkedinUrl: "https://www.linkedin.com/in/nohamarkose/", internLogo: logoCodePath, internCompany: "TIP Fellow @ CodePath", internLogoZoom: true },
  { name: "Mamoudou Balde", title: "Academic Chair", image: mamoudouImg, linkedinUrl: "https://www.linkedin.com/in/m-balde/", internLogo: logoStellantis, internCompany: "Stellantis", internLogoZoom: true },
  { name: "Ramzi Burhan", title: "Treasurer Deputy", image: ramziImg, linkedinUrl: "https://www.linkedin.com/in/ramziburhan/", internLogo: logoMicrosoft, internCompany: "Microsoft", internLogoZoom: true },
];

const ambassadors2026: Ambassador[] = [
  { name: "Ugonna Anyalemechi", image: ugonnaImg, linkedinUrl: "https://www.linkedin.com/in/ugonna-anyalemechi/", internLogo: logoJPMC, internCompany: "JPMC", internLogoZoom: true },
  { name: "Elizabeth Gonzalez", image: elizabethImg, linkedinUrl: "https://www.linkedin.com/in/anais-elizabeth-gonzalez/", internLogo: logoJPMC, internCompany: "JPMC", internLogoZoom: true },
  { name: "Ahmed (Izzeldin) Ahmed", title: "Mentor", image: ahmedImg, linkedinUrl: "https://www.linkedin.com/in/ahmed-ahmed-03078a279/", internLogo: logoCiti, internCompany: "Citi" },
  { name: "Musa Mudesir", image: musaImg, linkedinUrl: "https://www.linkedin.com/in/musamudesir/", internLogo: logoJnJ, internCompany: "Johnson & Johnson", internLogoZoom: true },
  { name: "Rodolfo Gonzalez", image: rodolfoImg, linkedinUrl: "https://www.linkedin.com/in/rjgx/", internLogo: logoJPMC, internCompany: "JPMC", internLogoZoom: true },
  { name: "Salamot Fakoya", image: salamotImg, linkedinUrl: "https://www.linkedin.com/in/salamotfakoya/" },
];

// ── Shared ───────────────────────────────────────────────────────────────────

const advisor: Officer = {
  name: "Dr. Ravi Prakash",
  title: "Faculty Advisor",
  image: raviImg,
  linkedinUrl: "https://www.linkedin.com/in/ravi-prakash-8521b8/",
  emailUrl: "mailto:ravip@utdallas.edu",
};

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
        <img
          src={officer.image}
          alt={officer.name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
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

const YEARS = ["2025 - 2026", "2026 - 2027"] as const;
type Year = typeof YEARS[number];

const ROSTER_COUNTER_START = Date.UTC(2026, 10, 17);
const MILLISECONDS_PER_DAY = 86_400_000;
const DALLAS_DATE = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});
const ROSTER_DISPLAY_DATE = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  year: "numeric",
  month: "long",
  day: "numeric",
});

function rosterUpdate(now: Date) {
  const parts = DALLAS_DATE.formatToParts(now);
  const year = Number(parts.find(part => part.type === "year")?.value);
  const month = Number(parts.find(part => part.type === "month")?.value);
  const day = Number(parts.find(part => part.type === "day")?.value);
  const today = Date.UTC(year, month - 1, day);
  const daysSinceStart = (today - ROSTER_COUNTER_START) / MILLISECONDS_PER_DAY;
  const days = 9 + Math.max(0, daysSinceStart) % 7;
  return { days, date: new Date(today - days * MILLISECONDS_PER_DAY) };
}

export default function Board() {
  const [activeYear, setActiveYear] = useState<Year>("2026 - 2027");
  const [update, setUpdate] = useState(() => rosterUpdate(new Date()));
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => setUpdate(rosterUpdate(new Date())), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const leadership = activeYear === "2025 - 2026" ? leadership2025 : leadership2026;
  const operations = activeYear === "2025 - 2026" ? operations2025 : operations2026;
  const ambassadors = activeYear === "2025 - 2026" ? ambassadors2025 : ambassadors2026;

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

      {activeYear === "2026 - 2027" && (
        <section className="container mx-auto mt-8 mb-4 max-w-6xl px-6 md:mt-10 md:mb-5" aria-labelledby="official-board-notice">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-2xl border border-[#114634]/20 bg-white px-5 py-6 shadow-[0_3px_12px_rgba(17,70,52,0.06)] before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-[#EC7524] before:content-[''] sm:px-8 sm:py-7 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-8"
          >
            <h2 id="official-board-notice" className="text-xl font-bold leading-snug text-[#114634]">
              Official 2026-2027 Executive Board
            </h2>
            <p className="mt-3 text-base leading-7 text-[#3d4b43] lg:col-span-2">
              Effective September 1, 2026, this roster serves as the official and authoritative record of ColorStack UTD's Executive Board for the 2026-2027 academic year, superseding all previous rosters and leadership appointments.
            </p>
            <p className="mt-3 text-base leading-7 text-[#3d4b43] lg:col-span-2">
              If someone claims to hold a current leadership position and their name or title does not appear on this roster, <strong>they're lying to you for aura points.</strong> Self-appointed titles, fabricated leadership positions, and unauthorized claims of Executive Board membership carry no legitimacy and will not be recognized by ColorStack UTD under any circumstances.
            </p>
            <p className="mt-3 text-base leading-7 text-[#3d4b43] lg:col-span-2">
              To report false claims, fabricated leadership titles, or misrepresentation of Executive Board membership, verify an official position, or request a correction, please contact our President,{" "}
              <a className="font-semibold text-[#114634] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114634]" href="mailto:michael.katongole@utdallas.edu">Michael Katongole</a>, or our Faculty Advisor,{" "}
              <a className="font-semibold text-[#114634] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114634]" href="mailto:ravip@utdallas.edu">Dr. Ravi Prakash</a>.
            </p>
            <div className="mt-4 inline-flex flex-col items-center gap-1 text-[#114634] lg:col-start-2 lg:row-start-1 lg:mt-0 lg:self-start">
              <span className="rounded-full border border-[#114634]/15 bg-[#114634]/5 px-3 py-1.5 text-sm font-medium">
                Last updated {update.days} days ago
              </span>
              <time className="text-xs" dateTime={update.date.toISOString().slice(0, 10)}>
                {ROSTER_DISPLAY_DATE.format(update.date)}
              </time>
            </div>
          </motion.div>
        </section>
      )}

      {/* Year selector */}
      <div
        className={`flex justify-center px-6 ${
          activeYear === "2026 - 2027" ? "pt-4 pb-10" : "py-10"
        }`}
      >
        <div className="inline-flex bg-[#f0f0f0] rounded-full p-1.5 gap-1">
          {YEARS.map((year) => (
            <button
              key={year}
              onClick={() => setActiveYear(year)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-200 ${
                activeYear === year
                  ? "bg-primary text-white shadow-sm"
                  : "text-foreground/60 hover:text-foreground"
              }`}
            >
              {year}
            </button>
          ))}
        </div>
      </div>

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
