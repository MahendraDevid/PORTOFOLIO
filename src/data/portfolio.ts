export type ProjectCategory =
  | "All"
  | "Web & Backend"
  | "Data Analysis"
  | "UI/UX";

export interface TimelineRecord {
  role: string;
  company: string;
  period: string;
  category: "Work Internship" | "Academic Teaching" | "Leadership";
  award?: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  location: string;
  focus: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  role: string;
  outcome: string;
  summary: string;
  description: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  figmaUrl?: string;
  itchUrl?: string;
  websiteUrl?: string;
  featuredSize?: "wide" | "standard";
}

export const PROFILE = {
  name: "Mahendra Devid Putra Anwar",
  shortName: "Mahendra Devid",
  availability: "Available for Internship",
  headline:
    "Computer Science Student | Software Development, Data Analysis & UI/UX",
  bio: "Mahasiswa S1 Ilmu Komputer Universitas Pendidikan Indonesia (UPI) dengan GPA 3.58/4.00. Menggabungkan rekayasa web & backend, analisis data, asistensi praktikum basis data, serta UI/UX dan art direction di BEM KEMAKOM.",
  email: "mahendradevidrpl@gmail.com",
  altEmail: "mahendradevid30@upi.edu",
  phone: "0895365981787",
  location: "Bandung, Jawa Barat",
  profileImage: "/profile.JPG",
  githubUrl: "https://github.com/MahendraDevid",
  linkedinUrl:
    "https://www.linkedin.com/in/mahendra-devid-putra-anwar-abb059301/",
  instagramKemakom: "https://www.instagram.com/kemakomupi/",
  instagramGcc: "https://www.instagram.com/gced_isolaedu/",
  instagramMade: "https://www.instagram.com/modemade_/",
  cvUrl: "/cv.pdf",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const EDUCATION: EducationItem = {
  degree: "Bachelor of Computer Science",
  institution: "Universitas Pendidikan Indonesia (UPI)",
  period: "Sep 2024 – Jun 2028 (Expected)",
  gpa: "3.58 / 4.00",
  location: "Bandung, Jawa Barat",
  focus:
    "Fokus pada rekayasa perangkat lunak, manajemen basis data, desain UI/UX, dan analisis data.",
};

export const TIMELINE_EXPERIENCES: TimelineRecord[] = [
  {
    role: "Database Management Systems (SMBD) Practicum Teaching Assistant",
    company: "Universitas Pendidikan Indonesia — Bandung",
    period: "Feb 2026 – Jun 2026",
    category: "Academic Teaching",
    description:
      "Mengajar dan membimbing sesi praktikum Sistem Manajemen Basis Data (SMBD) serta mendampingi proyek akhir basis data mahasiswa.",
    highlights: [
      "Mengajar Advanced SQL Queries & PHP (CRUD), Database Normalization & Aggregate Functions.",
      "Membawakan materi Data Management (Database Backup, Authentication, SQL Injection Prevention) & co-instructing ERD.",
      "Mentoring kelompok mahasiswa dalam troubleshooting proyek akhir basis data.",
    ],
    tags: ["SQL", "MySQL", "PHP CRUD", "ERD", "Data Security"],
  },
  {
    role: "Graphic Designer & Web Developer Intern",
    company:
      "Global Citizenship Education Cooperation Centre (GCC) Indonesia",
    period: "Jan 2026 – Jun 2026",
    category: "Work Internship",
    description:
      "Mengelola dan mengembangkan website organisasi, kanal media sosial, serta menjadi koordinator tim magang pada acara nasional di Yogyakarta.",
    highlights: [
      "Mengembangkan dan mengelola website organisasi (artikel berita, galeri foto, dan publikasi buku digital).",
      "Mengelola media sosial dan merancang Instagram feeds serta aset grafis promosi menggunakan Figma.",
      "Mengkoordinasi tim intern di Yogyakarta untuk Focus Group Discussion: GCED for TVET Module Development & Validation.",
    ],
    tags: ["Web Dev", "Figma", "Graphic Design", "Event Ops"],
  },
  {
    role: "Head of Creative Bureau",
    company: "BEM KEMAKOM FPMIPA UPI",
    period: "Jan 2026 – Present",
    category: "Leadership",
    award: "Best Bureau Head Award",
    description:
      "Memimpin biro kreatif dalam memproduksi konten visual dan memperkuat branding BEM KEMAKOM di seluruh platform media sosial.",
    highlights: [
      "Mengelola tim desain, menyusun Style Guide & Layout Penempatan Feeds 2026.",
      "Meraih penghargaan Best Bureau Head atas kepemimpinan, produktivitas tinggi, dan dampak kontribusi kreatif.",
    ],
    tags: ["Leadership", "Art Direction", "Style Guide", "Figma"],
  },
  {
    role: "Steering Committee of PDDD",
    company: "COSION XXVI KEMAKOM",
    period: "Nov 2026",
    category: "Leadership",
    description:
      "Membimbing kepala divisi dan tim PDDD terkait alur kerja acara serta melakukan Quality Control (QC) seluruh publikasi visual.",
    highlights: [
      "Memberikan arahan workflow dan panduan teknis untuk tim PDDD.",
      "Melakukan Quality Control (QC) desain grafis, video promosi, dan caption Instagram untuk konsistensi pesan.",
    ],
    tags: ["Quality Control", "Workflow Advisory", "Visual Branding"],
  },
  {
    role: "Staff of Creative Bureau",
    company: "BEM KEMAKOM FPMIPA UPI",
    period: "Jan 2025 – Dec 2025",
    category: "Leadership",
    description:
      "Merancang aset grafis untuk publikasi organisasi, laporan kegiatan, dan feed media sosial bersama tim kreatif.",
    highlights: [
      "Memproduksi materi visual seperti Cover Report Bincang Karir, Cover Report RAM, dan seri Apresiasi UKK & Komunitas.",
    ],
    tags: ["Figma", "Canva", "Social Media"],
  },
  {
    role: "Data Analyst Intern",
    company: "PT Keberlanjutan Strategis Indonesia — Bandung",
    period: "Aug 2023 – Nov 2023",
    category: "Work Internship",
    description:
      "Mengumpulkan, menyusun, dan menganalisis dataset publik kantor pajak di Jawa Barat dan Bandung menjadi visualisasi yang actionable.",
    highlights: [
      "Mengumpulkan dan menstrukturkan dataset publik kantor pajak di Jawa Barat menggunakan Microsoft Excel.",
      "Menganalisis dataset kantor pajak Bandung dan membuat visualisasi data dengan Python, Pandas, NumPy, dan Matplotlib.",
    ],
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Excel"],
  },
  {
    role: "Backend Developer Intern",
    company: "PT Median Talenta Raya (MedianSkill) — Bandung",
    period: "Jan 2023 – Apr 2023",
    category: "Work Internship",
    description:
      "Membangun aplikasi web full-stack dan fitur otomatisasi pemrosesan sertifikat digital berbasis Django dan OpenCV.",
    highlights: [
      "Membangun aplikasi web full-stack (AplikasiKontak) menggunakan framework Django.",
      "Mengembangkan fitur automated date-stamping untuk sistem e-Certificate dengan mengintegrasikan OpenCV di dalam Django.",
    ],
    tags: ["Django", "Python", "OpenCV", "SQL"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Programming & Web",
    items: ["Python", "Django", "Laravel", "Vue.js", "PHP", "HTML/CSS"],
  },
  {
    title: "Data & Security",
    items: [
      "SQL / MySQL",
      "Pandas & NumPy",
      "Matplotlib",
      "OpenCV",
      "DB Backup & SQLi Prevention",
    ],
  },
  {
    title: "Design & Creative",
    items: ["Figma", "Canva", "CapCut", "Design Systems", "AI Prompting"],
  },
  {
    title: "Soft Skills",
    items: ["Adaptability", "Collaboration", "Mentoring", "Creative Leadership"],
  },
];

export const MARQUEE_TECH: string[] = [
  "Python",
  "Django",
  "Laravel",
  "Vue.js",
  "PHP",
  "SQL / MySQL",
  "OpenCV",
  "Pandas & NumPy",
  "Matplotlib",
  "Figma",
  "Canva",
  "CapCut",
  "AI Prompting",
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Web & Backend",
  "Data Analysis",
  "UI/UX",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "clash-combo-uiux",
    title: "Clash Combo",
    category: "UI/UX",
    year: "Dec 2026",
    role: "UI/UX Game Designer",
    outcome:
      "Menyusun Lo-Fi hingga Hi-Fi wireframes dan in-game UI flow yang terintegrasi mulus dengan developer & ilustrator.",
    summary:
      "Perancangan antarmuka (UI) dan pengalaman pengguna (UX) game mulai dari Lo-Fi hingga Hi-Fi wireframes bersama tim developer & ilustrator.",
    description:
      "Merancang UI dan UX untuk game Clash Combo dengan menyusun tata letak in-game yang intuitif dan alur navigasi pemain yang mulus dari layar menu hingga gameplay inti.",
    highlights: [
      "Merancang layout in-game dan navigation flows yang intuitif untuk pemain",
      "Membuat Low-Fidelity (Lo-Fi) dan High-Fidelity (Hi-Fi) wireframes layar gameplay",
      "Berkolaborasi erat dengan game developer dan ilustrator untuk integrasi visual & teknis",
    ],
    tags: ["Figma", "Game UI/UX", "Lo-Fi / Hi-Fi", "Wireframing"],
    itchUrl: "https://bedils.itch.io/clash-combo",
    featuredSize: "wide",
  },
  {
    id: "gasmancing-web",
    title: "GasMancing",
    category: "Web & Backend",
    year: "Nov 2025",
    role: "Frontend Developer & UI/UX Designer",
    outcome:
      "Membangun visual design system lengkap dan menerjemahkannya menjadi frontend Vue.js responsif terhubung API.",
    summary:
      "Sistem desain visual, layout responsif desktop/mobile, serta implementasi frontend Vue.js terintegrasi dengan backend API.",
    description:
      "Mengembangkan identitas antarmuka dan frontend aplikasi GasMancing secara end-to-end, mulai dari penyusunan design system hingga integrasi API dinamis.",
    highlights: [
      "Membangun visual design system (palet warna dan tipografi) sebagai panduan UI/UX",
      "Merancang layout UI/UX responsif yang optimal untuk desktop maupun mobile",
      "Menerjemahkan desain ke antarmuka Vue.js fungsional dan terintegrasi backend API",
    ],
    tags: ["Vue.js", "Figma", "Design System", "REST API"],
    githubUrl: "https://github.com/MahendraDevid/WebsiteGasMancingV2",
    featuredSize: "standard",
  },
  {
    id: "aplikasikontak-ecertificate",
    title: "E-Certificate OpenCV Automation & AplikasiKontak",
    category: "Web & Backend",
    year: "2023",
    role: "Backend Developer Intern @ PT Median Talenta Raya",
    outcome:
      "Mengotomatisasi date-stamping e-Certificate dengan OpenCV di dalam Django dan meluncurkan full-stack AplikasiKontak.",
    summary:
      "Aplikasi web full-stack Django (AplikasiKontak) dan fitur automated date-stamping sistem e-Certificate menggunakan OpenCV.",
    description:
      "Proyek backend dan full-stack selama magang di PT Median Talenta Raya (MedianSkill) yang menggabungkan manajemen kontak berbasis Django dengan pemrosesan sertifikat otomatis.",
    highlights: [
      "Membangun aplikasi web full-stack AplikasiKontak menggunakan Django framework",
      "Mengembangkan fitur automated date-stamping untuk e-Certificate dengan OpenCV di Django",
      "Mengelola skema basis data relasional dan alur pemrosesan file server-side",
    ],
    tags: ["Django", "Python", "OpenCV", "SQL"],
    githubUrl: "https://github.com/MahendraDevid/AplikasiKontak",
    featuredSize: "standard",
  },
  {
    id: "tax-office-data-analysis",
    title: "Bandung Tax Office Data Visualization",
    category: "Data Analysis",
    year: "2023",
    role: "Data Analyst Intern @ PT Keberlanjutan Strategis Indonesia",
    outcome:
      "Menstrukturkan dataset publik kantor pajak Jawa Barat & menghasilkan visualisasi analitik Bandung dengan Python.",
    summary:
      "Pengumpulan dataset publik kantor pajak Jawa Barat dan visualisasi data analitik wilayah Bandung menggunakan Python.",
    description:
      "Studi analisis data publik kantor pelayanan pajak di Jawa Barat dan Bandung untuk menghasilkan temuan visual yang mendukung pengambilan keputusan.",
    highlights: [
      "Mengumpulkan dan menstrukturkan dataset publik kantor pajak Jawa Barat via Microsoft Excel",
      "Menganalisis dataset kantor pajak Bandung dengan Python, Pandas, dan NumPy",
      "Menghasilkan visualisasi data yang actionable menggunakan Matplotlib",
    ],
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Excel"],
    githubUrl: "https://github.com/MahendraDevid",
    featuredSize: "wide",
  },
  {
    id: "gcc-indonesia-portal",
    title: "GCC Indonesia Web & Digital Assets",
    category: "Web & Backend",
    year: "2026",
    role: "Graphic Designer & Web Developer Intern",
    outcome:
      "Mengelola portal web GCC Indonesia (berita, galeri, buku digital) sekaligus memimpin koordinasi FGD di Yogyakarta.",
    summary:
      "Pengembangan dan pengelolaan website organisasi GCC Indonesia lengkap dengan artikel berita, galeri foto, dan publikasi buku digital.",
    description:
      "Mengelola portal web Global Citizenship Education Cooperation Centre (GCC) Indonesia sekaligus memproduksi aset grafis promosi dan feed media sosial.",
    highlights: [
      "Mengembangkan dan memelihara website organisasi secara berkala",
      "Mengelola pembaruan konten artikel berita, galeri foto, dan publikasi buku digital",
      "Merancang materi visual Instagram feeds dan aset kampanye menggunakan Figma",
    ],
    tags: ["Web Dev", "Figma", "Content Ops", "Digital Publishing"],
    websiteUrl: "https://gcc.upi.edu/",
    featuredSize: "standard",
  },
];
