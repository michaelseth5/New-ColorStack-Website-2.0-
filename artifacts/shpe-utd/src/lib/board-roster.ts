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
import abdulImg from "@assets/Abdul_Kallon.webp";
import halemaImg from "@assets/Halema.webp";

export interface Officer {
  name: string;
  title: string;
  image?: string;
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

export interface Ambassador {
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

export const leadership2025: Officer[] = [
  { name: "Hajar Abdulkadir", title: "Co-President", image: hajarImg, linkedinUrl: "https://www.linkedin.com/in/hajarabdulkadir/" },
  { name: "Oluwadamilare Sunmola", title: "Co-President", image: oluwadamilareImg, linkedinUrl: "https://www.linkedin.com/in/oluwadamilare-sunmola/" },
  { name: "Michael Katongole", title: "Vice President", image: michaelImg, linkedinUrl: "https://www.linkedin.com/in/michael-k-65b1a8222/" },
  { name: "Ramzi Burhan", title: "Treasurer", image: ramziImg, linkedinUrl: "https://www.linkedin.com/in/ramziburhan/" },
  { name: "Marwan Hegazy", title: "Secretary", image: marwanImg, linkedinUrl: "https://www.linkedin.com/in/marwan-hegazy/" },
];

export const operations2025: Officer[] = [
  { name: "Noha Markose", title: "Public Communications", image: nohaImg, linkedinUrl: "https://www.linkedin.com/in/nohamarkose/" },
  { name: "Akram Hassen", title: "Academic & Career Chair", image: akramImg, linkedinUrl: "https://www.linkedin.com/in/akram-hassen/" },
  { name: "Musa Mudesir", title: "Corporate & Outreach", image: musaImg, linkedinUrl: "https://www.linkedin.com/in/musamudesir/" },
];

export const ambassadors2025: Ambassador[] = [
  { name: "Jose Rogel", image: joseImg, linkedinUrl: "https://www.linkedin.com/in/jose-rogel/" },
  { name: "Timage Abubaker", image: timageImg, linkedinUrl: "https://www.linkedin.com/in/timage-abubakar/" },
  { name: "Rodolfo Gonzalez", image: rodolfoImg, linkedinUrl: "https://www.linkedin.com/in/rjgx/" },
  { name: "Hasset Getachew", image: hassetImg, linkedinUrl: "https://www.linkedin.com/in/hassetgetachew/" },
  { name: "Damian Aguilar", image: damianImg, linkedinUrl: "https://www.linkedin.com/in/damianaguilar2004/" },
  { name: "Mamoudou Balde", image: mamoudouImg, linkedinUrl: "https://www.linkedin.com/in/m-balde/" },
  { name: "Nadir Muktar", image: nadirImg, linkedinUrl: "https://www.linkedin.com/in/nadirmuktar/" },
];

// ── Fall 2026 ─────────────────────────────────────────────────────────────

export const leadership2026: Officer[] = [
  { name: "Michael Katongole", title: "President", image: michaelImg, linkedinUrl: "https://www.linkedin.com/in/michael-k-65b1a8222/", internLogo: logoCiti, internCompany: "Citi" },
  { name: "Jose Rogel", title: "Vice President", image: joseImg, linkedinUrl: "https://www.linkedin.com/in/jose-rogel/", internLogo: logoCloudflare, internCompany: "Cloudflare", internLogoZoom: true },
  { name: "Leila Igwegbe", title: "Product Manager", image: leilaImg, linkedinUrl: "https://www.linkedin.com/in/leila-igwegbe/", internLogo: logoDatadog, internCompany: "Datadog", internLogoZoom: true },
  { name: "Hajar Abdulkadir", title: "Founder", image: hajarImg, linkedinUrl: "https://www.linkedin.com/in/hajarabdulkadir/", internLogo: logoJPMC, internCompany: "JPMC", internLogoZoom: true },
  { name: "Oluwadamilare Sunmola", title: "Founder", image: oluwadamilareImg, linkedinUrl: "https://www.linkedin.com/in/oluwadamilare-sunmola/", internLogo: logoCapitalOne, internCompany: "Capital One", internLogoZoom: true },
];

export const operations2026: Officer[] = [
  { name: "Hasset Getachew", title: "Treasurer", image: hassetImg, linkedinUrl: "https://www.linkedin.com/in/hassetgetachew/", internLogo: logoCodePath, internCompany: "TIP Fellow @ CodePath", internLogoZoom: true },
  { name: "Timage Abubaker", title: "Public Communications", image: timageImg, linkedinUrl: "https://www.linkedin.com/in/timage-abubakar/", internLogo: logoBoA, internCompany: "Bank of America", internBadgeClass: "w-16 h-9", internLogoClass: "w-full h-full object-contain" },
  { name: "Anthonio Odonkor", title: "Corporate & Outreach Director", image: anthonioImg, linkedinUrl: "https://www.linkedin.com/in/anthonio-odonkor-795315359/", internLogo: logoCodePath, internCompany: "TIP Fellow @ CodePath", internLogoZoom: true },
  { name: "Mayowa Akinyede", title: "Tech Coordinator", image: mayowaImg, linkedinUrl: "https://www.linkedin.com/in/mayowa-akinyede-cs/", internLogo: logoEA, internCompany: "EA Sports", internLogoZoom: true },
  { name: "Alejandro Gomez De Mendieta", title: "Tech Coordinator", image: alejandroImg, linkedinUrl: "https://www.linkedin.com/in/alejandro-gomez-de-mendieta/", internLogo: logoPurdue, internCompany: "Purdue", internLogoZoom: true },
  { name: "Noha Markose", title: "Historian", image: nohaImg, linkedinUrl: "https://www.linkedin.com/in/nohamarkose/", internLogo: logoCodePath, internCompany: "TIP Fellow @ CodePath", internLogoZoom: true },
  { name: "Mamoudou Balde", title: "Academic Chair", image: mamoudouImg, linkedinUrl: "https://www.linkedin.com/in/m-balde/", internLogo: logoStellantis, internCompany: "Stellantis", internLogoZoom: true },
  { name: "Ramzi Burhan", title: "Treasurer Deputy", image: ramziImg, linkedinUrl: "https://www.linkedin.com/in/ramziburhan/", internLogo: logoMicrosoft, internCompany: "Microsoft", internLogoZoom: true },
];

export const ambassadors2026: Ambassador[] = [
  { name: "Ugonna Anyalemechi", image: ugonnaImg, linkedinUrl: "https://www.linkedin.com/in/ugonna-anyalemechi/", internLogo: logoJPMC, internCompany: "JPMC", internLogoZoom: true },
  { name: "Elizabeth Gonzalez", image: elizabethImg, linkedinUrl: "https://www.linkedin.com/in/anais-elizabeth-gonzalez/", internLogo: logoJPMC, internCompany: "JPMC", internLogoZoom: true },
  { name: "Ahmed (Izzeldin) Ahmed", title: "Mentor", image: ahmedImg, linkedinUrl: "https://www.linkedin.com/in/ahmed-ahmed-03078a279/", internLogo: logoCiti, internCompany: "Citi" },
  { name: "Musa Mudesir", image: musaImg, linkedinUrl: "https://www.linkedin.com/in/musamudesir/", internLogo: logoJnJ, internCompany: "Johnson & Johnson", internLogoZoom: true },
  { name: "Rodolfo Gonzalez", image: rodolfoImg, linkedinUrl: "https://www.linkedin.com/in/rjgx/", internLogo: logoJPMC, internCompany: "JPMC", internLogoZoom: true },
  { name: "Salamot Fakoya", image: salamotImg, linkedinUrl: "https://www.linkedin.com/in/salamotfakoya/" },
  { name: "Halema Diab", image: halemaImg, linkedinUrl: "https://www.linkedin.com/in/halema-d-06034636a/" },
];

// ── Shared ───────────────────────────────────────────────────────────────────

export const advisor: Officer = {
  name: "Dr. Ravi Prakash",
  title: "Faculty Advisor",
  image: raviImg,
  linkedinUrl: "https://www.linkedin.com/in/ravi-prakash-8521b8/",
  emailUrl: "mailto:ravip@utdallas.edu",
};

// ── Spring 2027 ──────────────────────────────────────────────────────────────

// Reuse existing profiles where available, preserving the archived Fall roster.
export const leadershipSpring2027: Officer[] = [
  { ...operations2026[0], title: "President" },
  { name: "Abdul Kallon", title: "Vice President of Internal Affairs", image: abdulImg, linkedinUrl: "https://www.linkedin.com/in/abdul-k-kallon/", internLogo: logoCapitalOne, internCompany: "Capital One", internLogoZoom: true },
  { ...operations2026[2], title: "Vice President of External Affairs" },
  { ...ambassadors2026[5], title: "Treasurer" },
  leadership2026[2], // Leila Igwegbe — Product Manager
  { ...leadership2026[0], title: "Founder" },
  leadership2026[3],
  leadership2026[4],
];

const springLeadershipNames = new Set(leadershipSpring2027.map(member => member.name));

export const operationsSpring2027 = operations2026.filter(member => !springLeadershipNames.has(member.name));
export const ambassadorsSpring2027: Ambassador[] = ambassadors2026.filter(member => !springLeadershipNames.has(member.name));
