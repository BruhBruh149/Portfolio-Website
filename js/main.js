const translations = {
  en: {
    'nav.home': 'Overview',
    'nav.about': 'Profile',
    'nav.projects': 'Projects',
    'nav.skills': 'Capabilities',
    'nav.experience': 'Experience',
    'nav.certs': 'Credentials',
    'nav.contact': 'Contact',

    'hero.badge': 'Data Analyst Intern · Badan Kebijakan Transportasi',
    'hero.subtitle':
      'Informatics student at <strong>Universitas Multimedia Nusantara</strong> focusing on <strong>Data Analytics</strong>, <strong>Web Development</strong>, and <strong>UI/UX Design</strong> — turning transportation, aviation, and operational datasets into clear, decision-ready systems.',
    'hero.ctaProjects': 'View Selected Work',
    'hero.ctaResume': 'Curriculum Vitae',
    'hero.ctaContact': 'Contact',

    'dossier.status': 'Active',
    'dossier.role': 'Data Analyst · Web Developer',
    'dossier.focusLabel': 'Core Focus',
    'dossier.sector': 'Transport & Aviation BI',
    'dossier.aviationLabel': 'Aviation Interest',
    'dossier.aviationVal': 'Boeing & Airbus · Simmer Since 2020',
    'dossier.assignLabel': 'Assignment',
    'dossier.stackLabel': 'Primary Stack',

    'stats.records': 'Survey Records Analyzed',
    'stats.cycles': 'Flight Cycles Modeled',
    'stats.projects': 'Featured Works',
    'stats.experience': 'Experience Roles',

    'about.tag': 'Profile',
    'about.title': 'Analytical rigor meets aviation discipline',
    'about.lead':
      'Bridging data engineering, predictive modeling, and clean web interfaces to support operational and policy decisions.',
    'about.heading': 'Background & Approach',
    'about.p1':
      'I am an Informatics undergraduate at <strong>Universitas Multimedia Nusantara</strong>, currently working as a <strong>Data Analyst Intern at Badan Kebijakan Transportasi</strong> (Sep 2026 – Jan 2027). My work spans end-to-end ELT pipelines, Star Schema warehousing, machine learning, frontend web development, and UI/UX design.',
    'about.p2':
      'Beyond software and data, I am a dedicated <strong>commercial aviation enthusiast and flight simmer since 2020</strong> with a deep appreciation for <strong>Boeing and Airbus</strong> aircraft, from glass-cockpit avionics, FMC/MCDU flight planning, and airline route economics to utility turboprop and seaplane modeling. That commercial flight-deck discipline shapes every data pipeline and interface I build.',
    'about.e1Title': 'Boeing & Airbus Systems',
    'about.e1Desc': 'Glass-cockpit clarity, SOPs & structured workflows',
    'about.e2Title': 'Commercial & Fleet BI',
    'about.e2Desc': 'Airline economics, CASK, TOC & route modeling',
    'about.e3Title': 'Flight Simmer Since 2020',
    'about.e3Desc': 'IFR charts, flight planning & aviation enthusiast',
    'about.eduLabel': 'Education',
    'about.eduSub': 'Informatics Engineering',
    'about.curLabel': 'Current Role',
    'about.curSub': 'Data Analyst Intern (Sep 2026 – Jan 2027)',

    'cap.c1Title': 'Data Analytics & Policy Insights',
    'cap.c1Desc':
      'Multimodal survey analysis, transportation and aviation economics dashboards, and predictive modeling with Python, SQL, and Scikit-learn.',
    'cap.c2Title': 'Frontend & Web Engineering',
    'cap.c2Desc':
      'Responsive web interfaces, analytical dashboards, and REST APIs built with HTML, CSS, JavaScript, Streamlit, and FastAPI.',
    'cap.c3Title': 'UI/UX Systems & Prototyping',
    'cap.c3Desc':
      'Information architecture, wireframes, and interactive Figma prototypes designed for clarity across web and mobile products.',

    'projects.tag': 'Selected Work',
    'projects.title': 'Data Analytics, ML & Design Projects',
    'projects.filterAll': 'All Works',
    'projects.filterData': 'Data & ML',
    'projects.filterWeb': 'Web & AI',
    'projects.filterDesign': 'UI/UX Design',
    'projects.typeData': 'Decision Support',
    'projects.typeWeb': 'Side Project · AI Web App',
    'projects.typeAviation': 'Aviation Analytics',
    'projects.typeML': 'Machine Learning',
    'projects.typeUI': 'UI/UX Concept',
    'projects.typeMobile': 'UI/UX Design',
    'projects.roleDA': 'Data Analyst',
    'projects.roleML': 'Data Modeler',
    'projects.roleUI': 'UI/UX Designer',
    'projects.roleApp': 'Application Designer',
    'projects.readCase': 'Case Study →',
    'projects.archiveTag': 'Earlier Works · Archive',

    'projects.animaTitle': 'AnimaStudio AI — Animation & Prompt Studio',
    'projects.animaDesc':
      'Independent side project — a full-stack creative AI studio & PWA optimizing scene-by-scene animation storyboards, Character Vault consistency, TTS voiceover previews, multi-format exports (.srt/.md/.json), and prompts for Google AI Studio (Veo 2, Imagen 3 & Gemini).',
    'projects.animaNote': 'Note: The live web application is currently available in Indonesian only.',
    'projects.nataruTitle': 'NATARU Multimodal Transportation Analytics',
    'projects.nataruDesc':
      'End-to-end ELT pipeline, Star Schema warehouse (MySQL/SQLite & Parquet), Indonesian NLP/ABSA, and 9-tab Streamlit dashboard + FastAPI service analyzing 10,187 responses across 6 transport modes.',
    'projects.turboTitle': 'Turboprop Seaplane TOC & IAFF Dashboard',
    'projects.turboDesc':
      'Engineering economics comparing Seaplane vs. Landplane Total Operating Cost (DHC-6 & Cessna 208B) and Indonesian Aerial Firefighting Framework modeling across 5,320 historical sortie cycles.',
    'projects.fuelTitle': 'Vehicle Fuel Efficiency Classification',
    'projects.fuelDesc':
      'Comparative ML classification on 10,000 trip records evaluating 6 algorithms, with Random Forest reaching 90.60% accuracy and 0.892 F1 Macro.',
    'projects.umnTitle': 'My UMN Website Redesign Concept',
    'projects.umnDesc':
      'Redesign concept for the My UMN student portal at Universitas Multimedia Nusantara, improving layout clarity, navigation structure, and overall usability.',
    'projects.muslimTitle': 'Daily Muslim Redesign',
    'projects.muslimDesc':
      'Mobile application UI/UX redesign emphasizing streamlined navigation, clean content hierarchy, and consistent daily interaction flows.',
    'projects.classTitle': 'Class Room Concept',
    'projects.classDesc':
      'Conceptual education application focused on clear navigation, structured information hierarchy, and intuitive self-study workflows.',

    'skills.tag': 'Capabilities & Stack',
    'skills.title': 'Technical Practice Matrix',
    'skills.desc': 'Tools and engineering frameworks used across analytics pipelines, dashboards, and web applications.',
    'skills.s1': 'Data Analytics & Visualization',
    'skills.s1Desc': 'Exploratory analysis, statistical testing (IPA, t-tests), and interactive executive reporting.',
    'skills.s2': 'Data Engineering & Warehousing',
    'skills.s2Desc': 'Automated ELT pipelines, Star Schema modeling, and dual-engine relational persistence.',
    'skills.s3': 'Frontend Development',
    'skills.s3Desc': 'Responsive, accessible, structured web interfaces with clean typography and interactive states.',
    'skills.s4': 'Web & API Engineering',
    'skills.s4Desc': 'Interactive decision-support applications, REST endpoints, and automated verification suites.',
    'skills.s5': 'UI/UX Design',
    'skills.s5Desc': 'User flows, wireframing, and high-fidelity interactive prototypes for web and mobile.',
    'skills.s6': 'Machine Learning & NLP',
    'skills.s6Desc': 'Classification, regression, K-Means clustering, PCA, and Indonesian aspect-based sentiment.',

    'exp.tag': 'Flight Log',
    'exp.title': 'Professional & Organizational Experience',
    'exp.desc': 'Experience across transportation policy analytics, product design, content strategy, and organizational leadership.',
    'exp.e1Date': 'Sep 2026 — Jan 2027',
    'exp.e1Badge': 'Internship · Latest',
    'exp.e1Title': 'Data Analyst',
    'exp.e1B1':
      'Built end-to-end multimodal transportation analytics & automated ELT pipelines (NATARU 2025/2026) processing 10,187 survey records across 6 transport modes with Star Schema data warehousing',
    'exp.e1B2':
      'Engineered Turboprop Seaplane Total Operating Cost (TOC) and Indonesian Aerial Firefighting Framework (IAFF) analytical dashboards aligned with PM 8/2025 & NWCG PMS 518 policy standards',
    'exp.e1B3':
      'Developed interactive Streamlit decision-support dashboards, FastAPI microservices, and Scikit-learn predictive models to translate policy datasets into actionable executive insights',
    'exp.e2Badge': 'Administration',
    'exp.e2Title': 'Secretary',
    'exp.e2B1': 'Managed administrative operations and structured organizational documentation',
    'exp.e2B2': 'Coordinated organizational events and member engagement activities',
    'exp.e2B3': 'Streamlined internal communication and operational workflow processes',
    'exp.e3Badge': 'Marketing',
    'exp.e3Title': 'Content Strategist',
    'exp.e3B1': 'Developed structured content strategies for a lifestyle property brand',
    'exp.e3B2': 'Crafted engaging visual narratives across digital communication platforms',
    'exp.e3B3': 'Planned and executed marketing content calendars consistently',
    'exp.e4Badge': 'UI/UX Design',
    'exp.e4Title': 'Application Designer',
    'exp.e4B1':
      'Redesigned a customer platform while developing a new application interface from the ground up',
    'exp.e4B2': 'Created structured wireframes and interactive UI prototypes',
    'exp.e4B3': 'Collaborated on UX flows for training and education modules',

    'certs.tag': 'Credentials',
    'certs.title': 'Certifications & Curriculum Vitae',
    'certs.desc': 'Verified technical certifications and full executive resume.',
    'resume.title': 'Haikal Ibrahim Faturrahman — Full Resume',
    'resume.desc': 'Data Analyst · Frontend & Web Developer · UI/UX Designer · Universitas Multimedia Nusantara',
    'resume.cta': 'Open Resume',

    'contact.tag': 'Contact',
    'contact.title': 'Get in Touch',
    'contact.desc': 'Open for data analytics collaborations, web engineering work, and professional opportunities.',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied',
    'drawer.contextLabel': 'Context & Objective',
    'drawer.archLabel': 'Architecture & Approach',
    'drawer.stackLabel': 'Stack & Tools',
    'contact.formTitle': 'Send a Message',
    'contact.labelName': 'Name',
    'contact.labelEmail': 'Email',
    'contact.labelMsg': 'Message',
    'contact.phName': 'Your name',
    'contact.phEmail': 'your@email.com',
    'contact.phMsg': 'Tell me about your project or opportunity...',
    'contact.submit': 'Send Message',
    'contact.toast': 'Opening your email client to dispatch the message...',

    'footer.tagline': 'Data Analytics, Web Development & UI/UX Systems — built with precision and clarity.',
    'footer.copy': '© 2026 Haikal Ibrahim Faturrahman. All rights reserved.',
  },

  id: {
    'nav.home': 'Ringkasan',
    'nav.about': 'Profil',
    'nav.projects': 'Proyek',
    'nav.skills': 'Kapabilitas',
    'nav.experience': 'Pengalaman',
    'nav.certs': 'Sertifikasi',
    'nav.contact': 'Kontak',

    'hero.badge': 'Magang Data Analyst · Badan Kebijakan Transportasi',
    'hero.subtitle':
      'Mahasiswa Informatika di <strong>Universitas Multimedia Nusantara</strong> dengan fokus pada <strong>Analisis Data</strong>, <strong>Pengembangan Web</strong>, dan <strong>Desain UI/UX</strong> — mengolah data transportasi, aviasi, dan operasional menjadi sistem digital yang jelas dan siap diambil keputusan.',
    'hero.ctaProjects': 'Lihat Karya Pilihan',
    'hero.ctaResume': 'Curriculum Vitae',
    'hero.ctaContact': 'Kontak',

    'dossier.status': 'Aktif',
    'dossier.role': 'Data Analyst · Web Developer',
    'dossier.focusLabel': 'Fokus Utama',
    'dossier.sector': 'BI Transportasi & Aviasi',
    'dossier.aviationLabel': 'Minat Aviasi',
    'dossier.aviationVal': 'Boeing & Airbus · Simmer sejak 2020',
    'dossier.assignLabel': 'Penugasan',
    'dossier.stackLabel': 'Stack Utama',

    'stats.records': 'Data Survei Dianalisis',
    'stats.cycles': 'Siklus Terbang Dimodelkan',
    'stats.projects': 'Proyek Pilihan',
    'stats.experience': 'Peran Pengalaman',

    'about.tag': 'Profil',
    'about.title': 'Ketelitian analitis dengan disiplin aviasi',
    'about.lead':
      'Memadukan rekayasa data, pemodelan prediktif, dan antarmuka web yang bersih untuk mendukung keputusan operasional maupun kebijakan.',
    'about.heading': 'Latar Belakang & Pendekatan',
    'about.p1':
      'Saya adalah mahasiswa sarjana Informatika di <strong>Universitas Multimedia Nusantara</strong> yang saat ini menjalankan peran sebagai <strong>Magang Data Analyst di Badan Kebijakan Transportasi</strong> (Sep 2026 – Jan 2027). Pekerjaan saya mencakup pipeline ELT end-to-end, data warehouse Star Schema, machine learning, pengembangan web frontend, dan desain UI/UX.',
    'about.p2':
      'Di luar perangkat lunak dan data, saya adalah seorang <strong>antusias penerbangan komersial sekaligus flight simmer sejak 2020</strong> yang mengagumi pesawat <strong>Boeing dan Airbus</strong>, mulai dari avionik glass-cockpit, perencanaan penerbangan FMC/MCDU, dan ekonomi rute maskapai hingga pemodelan turboprop dan seaplane. Ketelitian operasi penerbangan komersial inilah yang membentuk setiap pipeline data dan antarmuka yang saya bangun.',
    'about.e1Title': 'Sistem Boeing & Airbus',
    'about.e1Desc': 'Kejelasan glass-cockpit, SOP & alur kerja terstruktur',
    'about.e2Title': 'BI Komersial & Armada',
    'about.e2Desc': 'Ekonomi maskapai, CASK, TOC & pemodelan rute',
    'about.e3Title': 'Flight Simmer sejak 2020',
    'about.e3Desc': 'Chart IFR, perencanaan terbang & antusias aviasi',
    'about.eduLabel': 'Pendidikan',
    'about.eduSub': 'Teknik Informatika',
    'about.curLabel': 'Peran Saat Ini',
    'about.curSub': 'Magang Data Analyst (Sep 2026 – Jan 2027)',

    'cap.c1Title': 'Analisis Data & Insight Kebijakan',
    'cap.c1Desc':
      'Analisis survei multimoda, dashboard ekonomi transportasi dan penerbangan, serta pemodelan prediktif dengan Python, SQL, dan Scikit-learn.',
    'cap.c2Title': 'Rekayasa Frontend & Web',
    'cap.c2Desc':
      'Antarmuka web responsif, dashboard analitik, dan REST API yang dibangun dengan HTML, CSS, JavaScript, Streamlit, serta FastAPI.',
    'cap.c3Title': 'Sistem UI/UX & Prototipe',
    'cap.c3Desc':
      'Arsitektur informasi, wireframe, dan prototipe interaktif Figma yang dirancang untuk kejelasan alur pada produk web maupun mobile.',

    'projects.tag': 'Karya Pilihan',
    'projects.title': 'Proyek Analisis Data, ML & Desain',
    'projects.filterAll': 'Semua Karya',
    'projects.filterData': 'Data & ML',
    'projects.filterWeb': 'Web & AI',
    'projects.filterDesign': 'Desain UI/UX',
    'projects.typeData': 'Sistem Pendukung Keputusan',
    'projects.typeWeb': 'Side Project · Aplikasi Web AI',
    'projects.typeAviation': 'Analitik Aviasi',
    'projects.typeML': 'Machine Learning',
    'projects.typeUI': 'Konsep UI/UX',
    'projects.typeMobile': 'Desain UI/UX',
    'projects.roleDA': 'Data Analyst',
    'projects.roleML': 'Data Modeler',
    'projects.roleUI': 'UI/UX Designer',
    'projects.roleApp': 'Application Designer',
    'projects.readCase': 'Studi Kasus →',
    'projects.archiveTag': 'Karya Terdahulu · Arsip',

    'projects.animaTitle': 'AnimaStudio AI — Studio Storyboard & Prompt Animasi',
    'projects.animaDesc':
      'Side project independen — studio web AI & PWA full-stack untuk merancang storyboard animasi scene-by-scene, konsistensi tokoh (Character Vault), pratinjau suara TTS, ekspor multi-format (.srt/.md/.json), dan prompt Google AI Studio (Veo 2, Imagen 3 & Gemini).',
    'projects.animaNote': 'Catatan: Antarmuka web live saat ini hanya tersedia dalam Bahasa Indonesia.',
    'projects.nataruTitle': 'Analitik Transportasi Multimoda NATARU',
    'projects.nataruDesc':
      'Pipeline ELT end-to-end, gudang data Star Schema (MySQL/SQLite & Parquet), NLP/ABSA Bahasa Indonesia, dan dashboard Streamlit 9-tab + layanan FastAPI terhadap 10.187 responden lintas 6 moda transportasi.',
    'projects.turboTitle': 'Dashboard Turboprop Seaplane TOC & IAFF',
    'projects.turboDesc':
      'Ekonomi teknik yang membandingkan Total Operating Cost Seaplane vs Landplane (DHC-6 & Cessna 208B) serta pemodelan Indonesian Aerial Firefighting Framework dari 5.320 siklus terbang historis.',
    'projects.fuelTitle': 'Klasifikasi Efisiensi Bahan Bakar Kendaraan',
    'projects.fuelDesc':
      'Klasifikasi ML komparatif pada 10.000 data perjalanan dengan mengevaluasi 6 algoritma; Random Forest meraih akurasi 90,60% dan F1 Macro 0,892.',
    'projects.umnTitle': 'Konsep Redesign Website My UMN',
    'projects.umnDesc':
      'Konsep perancangan ulang portal mahasiswa My UMN di Universitas Multimedia Nusantara untuk meningkatkan kejelasan tata letak, struktur navigasi, dan kenyamanan penggunaan.',
    'projects.muslimTitle': 'Redesign Aplikasi Daily Muslim',
    'projects.muslimDesc':
      'Perancangan ulang UI/UX aplikasi mobile yang menekankan navigasi ringkas, hierarki konten yang rapi, serta alur interaksi harian yang konsisten.',
    'projects.classTitle': 'Konsep Aplikasi Class Room',
    'projects.classDesc':
      'Konsep aplikasi edukasi yang berfokus pada navigasi yang jelas, struktur informasi terorganisir, dan alur belajar mandiri yang intuitif.',

    'skills.tag': 'Kapabilitas & Stack',
    'skills.title': 'Matriks Praktik Teknis',
    'skills.desc': 'Perangkat dan kerangka kerja rekayasa yang digunakan pada pipeline analitik, dashboard, dan aplikasi web.',
    'skills.s1': 'Analisis & Visualisasi Data',
    'skills.s1Desc': 'Analisis eksploratif, uji statistik (IPA, t-test), dan pelaporan eksekutif interaktif.',
    'skills.s2': 'Rekayasa & Gudang Data',
    'skills.s2Desc': 'Pipeline ELT otomatis, pemodelan Star Schema, dan persistensi relasional dual-engine.',
    'skills.s3': 'Pengembangan Frontend',
    'skills.s3Desc': 'Antarmuka web responsif, terstruktur, dan mudah diakses dengan tipografi yang bersih.',
    'skills.s4': 'Rekayasa Web & API',
    'skills.s4Desc': 'Aplikasi pendukung keputusan interaktif, endpoint REST, dan pengujian otomatis.',
    'skills.s5': 'Desain UI/UX',
    'skills.s5Desc': 'User flow, wireframing, dan prototipe interaktif presisi tinggi untuk web dan mobile.',
    'skills.s6': 'Machine Learning & NLP',
    'skills.s6Desc': 'Klasifikasi, regresi, klastering K-Means, PCA, serta analisis sentimen berbasis aspek.',

    'exp.tag': 'Catatan Perjalanan',
    'exp.title': 'Pengalaman Profesional & Organisasi',
    'exp.desc': 'Pengalaman di bidang analitik kebijakan transportasi, desain produk, strategi konten, dan kepemimpinan organisasi.',
    'exp.e1Date': 'Sep 2026 — Jan 2027',
    'exp.e1Badge': 'Magang · Terbaru',
    'exp.e1Title': 'Data Analyst',
    'exp.e1B1':
      'Membangun analitik transportasi multimoda end-to-end & pipeline ELT otomatis (NATARU 2025/2026) terhadap 10.187 data survei lintas 6 moda dengan Star Schema data warehouse',
    'exp.e1B2':
      'Merancang dashboard analitik Total Operating Cost (TOC) Turboprop Seaplane dan Indonesian Aerial Firefighting Framework (IAFF) sesuai standar regulasi PM 8/2025 & NWCG PMS 518',
    'exp.e1B3':
      'Mengembangkan dashboard pendukung keputusan Streamlit, microservice FastAPI, dan model prediktif Scikit-learn untuk menerjemahkan data kebijakan menjadi insight eksekutif',
    'exp.e2Badge': 'Administrasi',
    'exp.e2Title': 'Sekretaris',
    'exp.e2B1': 'Mengelola operasional administrasi dan dokumentasi organisasi secara terstruktur',
    'exp.e2B2': 'Mengkoordinasikan berbagai acara serta aktivitas keterlibatan anggota',
    'exp.e2B3': 'Menyederhanakan alur komunikasi internal dan proses kerja organisasi',
    'exp.e3Badge': 'Pemasaran',
    'exp.e3Title': 'Content Strategist',
    'exp.e3B1': 'Menyusun strategi konten terstruktur untuk brand properti gaya hidup',
    'exp.e3B2': 'Merancang narasi visual yang menarik di berbagai platform komunikasi digital',
    'exp.e3B3': 'Merencanakan dan mengeksekusi kalender konten pemasaran secara konsisten',
    'exp.e4Badge': 'Desain UI/UX',
    'exp.e4Title': 'Application Designer',
    'exp.e4B1':
      'Merancang ulang platform pelanggan sekaligus membangun desain antarmuka aplikasi baru dari awal',
    'exp.e4B2': 'Membuat wireframe terstruktur dan prototipe UI interaktif',
    'exp.e4B3': 'Berkolaborasi menyusun alur UX untuk modul pelatihan dan edukasi',

    'certs.tag': 'Kredensial',
    'certs.title': 'Sertifikasi & Curriculum Vitae',
    'certs.desc': 'Sertifikasi teknis terverifikasi dan resume eksekutif lengkap.',
    'resume.title': 'Haikal Ibrahim Faturrahman — Resume Lengkap',
    'resume.desc': 'Data Analyst · Frontend & Web Developer · UI/UX Designer · Universitas Multimedia Nusantara',
    'resume.cta': 'Buka Resume',

    'contact.tag': 'Kontak',
    'contact.title': 'Hubungi Saya',
    'contact.desc': 'Terbuka untuk kolaborasi analisis data, pengembangan web, dan peluang profesional.',
    'contact.email': 'Email',
    'contact.phone': 'Telepon',
    'contact.copy': 'Salin',
    'contact.copied': 'Tersalin',
    'drawer.contextLabel': 'Konteks & Tujuan',
    'drawer.archLabel': 'Arsitektur & Pendekatan',
    'drawer.stackLabel': 'Stack & Perangkat',
    'contact.formTitle': 'Kirim Pesan',
    'contact.labelName': 'Nama',
    'contact.labelEmail': 'Email',
    'contact.labelMsg': 'Pesan',
    'contact.phName': 'Nama lengkap Anda',
    'contact.phEmail': 'email@anda.com',
    'contact.phMsg': 'Ceritakan kebutuhan proyek atau peluang kerja sama...',
    'contact.submit': 'Kirim Pesan',
    'contact.toast': 'Membuka aplikasi email Anda untuk mengirim pesan...',

    'footer.tagline': 'Analisis Data, Pengembangan Web & Sistem UI/UX — dibangun dengan presisi dan kejelasan.',
    'footer.copy': '© 2026 Haikal Ibrahim Faturrahman. Hak cipta dilindungi.',
  },
};

const caseStudies = {
  animastudio: {
    link: 'https://anima-studio-six.vercel.app',
    image: 'Images/AnimaStudio.png',
    tags: ['Node.js', 'Express', 'JavaScript', 'PWA', 'Google Veo 2 / Imagen 3', 'Gemini Multimodal', 'Helmet'],
    en: {
      meta: 'SIDE PROJECT · AI WEB APP · DEC 2026',
      title: 'AnimaStudio AI — Animation & Prompt Studio',
      linkLabel: 'Open Live Web App',
      metrics: [
        { label: 'Animation Styles', value: '12+ Presets & Custom' },
        { label: 'Scene Pacing', value: 'Up to 12 Scenes' },
        { label: 'AI Video Engines', value: 'Veo 2 · Runway · Luma · MJ' },
        { label: 'Export Formats', value: '.md · .txt · .srt · .json' },
      ],
      context:
        'Built as an independent side project — an interactive creative AI studio web application and installable PWA designed for content creators, animators, and visual directors to generate structured scene-by-scene storyboards and cinematic prompts optimized for Google AI Studio (Veo 2, Imagen 3, and Gemini Multimodal). Note: The live web interface is currently available in Indonesian only.',
      approach: [
        'Engineered an Ultra-Short Prompt Expander that expands 1–3 word ideas into a 5-act cinematic arc with camera movement, lighting direction, and 4K 60fps English Veo 2 prompts.',
        'Implemented Character Vault and Environment Lock to preserve character faces, outfits, and world atmosphere across all scenes, plus a built-in Smart Fallback Engine.',
        'Added AI Scene Visualizer previews, browser TTS voiceover playback, multi-engine syntax conversion (Veo 2, Runway Gen-3 Alpha, Luma Dream Machine, Midjourney v6.1), and .srt subtitle export.',
        'Secured the Express backend with Helmet security headers, express-rate-limit, server-side .env API key isolation, and single-device UUID key locking.',
      ],
    },
    id: {
      meta: 'SIDE PROJECT · APLIKASI WEB AI · DES 2026',
      title: 'AnimaStudio AI — Studio Storyboard & Prompt Animasi',
      linkLabel: 'Buka Aplikasi Live',
      metrics: [
        { label: 'Gaya Animasi', value: '12+ Preset & Kustom' },
        { label: 'Struktur Adegan', value: 'Hingga 12 Scene' },
        { label: 'Konverter Video AI', value: 'Veo 2 · Runway · Luma · MJ' },
        { label: 'Format Ekspor', value: '.md · .txt · .srt · .json' },
      ],
      context:
        'Dikembangkan sebagai side project independen — aplikasi web studio kreatif AI interaktif dan PWA yang dapat diinstal untuk membantu kreator konten, animator, serta sutradara visual menyusun storyboard scene-by-scene dan prompt sinematik siap pakai bagi Google AI Studio (Veo 2, Imagen 3, dan Gemini Multimodal). Catatan: Antarmuka web live saat ini hanya tersedia dalam Bahasa Indonesia.',
      approach: [
        'Merancang Ultra-Short Prompt Expander yang mengembangkan ide 1–3 kata menjadi alur sinematik 5 babak lengkap dengan arahan kamera, pencahayaan, dan prompt bahasa Inggris Veo 2 4K 60fps.',
        'Menghadirkan Character Vault dan Environment Lock untuk menjaga konsistensi wajah, kostum, serta latar di seluruh adegan, didukung Smart Fallback Engine bawaan.',
        'Melengkapi studio dengan AI Scene Visualizer, pemutar suara TTS di browser, konverter sintaks multi-mesin (Veo 2, Runway Gen-3 Alpha, Luma Dream Machine, Midjourney v6.1), serta ekspor subtitle .srt.',
        'Mengamankan backend Express dengan header Helmet, express-rate-limit, isolasi API key di server .env, dan penguncian lisensi satu perangkat (Device UUID binding).',
      ],
    },
  },
  nataru: {
    link: 'https://github.com/BruhBruh149/PROJECT-ANALISIS-DATA-NATARU',
    image: '',
    tags: ['Python', 'Streamlit', 'MySQL / SQLite', 'Apache Parquet', 'Scikit-learn', 'FastAPI', 'Plotly'],
    en: {
      meta: 'DECISION SUPPORT SYSTEM · 2026',
      title: 'NATARU Multimodal Transportation Analytics',
      linkLabel: 'Open GitHub Repository',
      metrics: [
        { label: 'Sample Size', value: '10,187 Respondents' },
        { label: 'National CSI', value: '87.42% (4.37 / 5.00)' },
        { label: 'Early Warning ML', value: 'ROC-AUC 0.919' },
        { label: 'Test Integrity', value: '27 / 27 Passing' },
      ],
      context:
        'Evaluated national passenger experience, service quality, and policy literacy across 6 transportation modes (Railways, Ferry/ASDP, Commercial Aviation, Sea Transport, Private Vehicles, and Public Bus) during Indonesia’s 2025/2026 NATARU holiday peak.',
      approach: [
        'Built an automated ELT pipeline with Likert (1–5) validation, Scale 6 ("Uninformed") isolation, and Apache Parquet caching.',
        'Designed a Star Schema warehouse (2 dimensions, 5 fact tables, 7 views) supporting MySQL with automatic SQLite failover.',
        'Implemented 3-Pillar benchmarking, 4-Quadrant IPA, K-Means 3-persona clustering + 2D PCA, Indonesian NLP/ABSA, and a Random Forest dissatisfaction classifier.',
        'Delivered a 9-tab interactive Streamlit executive dashboard (Dual Experience Mode) alongside a 12-route FastAPI REST microservice.',
      ],
    },
    id: {
      meta: 'SISTEM PENDUKUNG KEPUTUSAN · 2026',
      title: 'Analitik Transportasi Multimoda NATARU',
      linkLabel: 'Buka Repositori GitHub',
      metrics: [
        { label: 'Ukuran Sampel', value: '10.187 Responden' },
        { label: 'CSI Nasional', value: '87,42% (4,37 / 5,00)' },
        { label: 'Model Risiko ML', value: 'ROC-AUC 0,919' },
        { label: 'Integritas Uji', value: '27 / 27 Lolos' },
      ],
      context:
        'Mengevaluasi pengalaman penumpang nasional, kualitas layanan, dan literasi kebijakan lintas 6 moda transportasi (Kereta Api, Penyeberangan ASDP, Angkutan Udara, Angkutan Laut, Kendaraan Pribadi, dan Bus AKAP/AKDP) selama periode libur NATARU 2025/2026.',
      approach: [
        'Membangun pipeline ELT otomatis dengan validasi skala Likert (1–5), isolasi Skala 6 ("Tidak Tahu"), serta caching Apache Parquet.',
        'Merancang gudang data Star Schema (2 tabel dimensi, 5 tabel fakta, 7 view analitik) pada MySQL dengan auto-failover SQLite.',
        'Menerapkan benchmarking 3 Pilar, matriks IPA 4 Kuadran, klastering K-Means 3 persona + 2D PCA, NLP/ABSA Bahasa Indonesia, dan klasifikasi risiko Random Forest.',
        'Menghadirkan dashboard eksekutif Streamlit 9-tab (Dual Experience Mode) serta microservice REST API FastAPI dengan 12 rute.',
      ],
    },
  },
  turboprop: {
    link: 'https://github.com/BruhBruh149/Turboprop-Dashboard-Projects',
    image: '',
    tags: ['Python', 'Streamlit', 'Plotly', 'Scikit-learn', 'MySQL / SQLite', 'Pytest'],
    en: {
      meta: 'AVIATION ANALYTICS · 2026',
      title: 'Turboprop Seaplane TOC & IAFF Dashboard',
      linkLabel: 'Open GitHub Repository',
      metrics: [
        { label: 'Historical Missions', value: '5,320 Flight Cycles' },
        { label: 'Delivery Regressor', value: 'R² = 0.9743' },
        { label: 'Safety Classifier', value: '99.29% Acc · 0.9997 AUC' },
        { label: 'Policy Alignment', value: 'PM 8/2025 · PMS 518' },
      ],
      context:
        'Combined aviation engineering economics—comparing Seaplane vs. Landplane Total Operating Cost (DHC-6 Twin Otter & Cessna 208B)—with the Indonesian Aerial Firefighting Framework (IAFF) across 39 aircraft and 11 operators.',
      approach: [
        'Quantified seaplane cost penalties (+28.5% on DHC-6-300, +36.4% on Cessna 208B), cruise drag, useful load impact, and 1.24x–1.28x saltwater MRO corrosion multipliers.',
        'Modeled turnaround cycle physics, crossover distance curves, and the 5-Gate Water Aerodrome & Scooping Site compliance framework.',
        'Trained ML models on 12,000 sortie samples (Random Forest & HistGradientBoosting) for water delivery rate, turnaround time, and mission Go/No-Go safety.',
        'Built YoY multi-year pro-forma financial valuation (EBITDA, NPV, IRR, BEP) inside an interactive Streamlit + SQL dashboard verified by Pytest.',
      ],
    },
    id: {
      meta: 'ANALITIK AVIASI · 2026',
      title: 'Dashboard Turboprop Seaplane TOC & IAFF',
      linkLabel: 'Buka Repositori GitHub',
      metrics: [
        { label: 'Data Misi Historis', value: '5.320 Siklus Terbang' },
        { label: 'Regresor Debit Air', value: 'R² = 0,9743' },
        { label: 'Klasifikasi Keselamatan', value: '99,29% Acc · 0,9997 AUC' },
        { label: 'Acuan Regulasi', value: 'PM 8/2025 · PMS 518' },
      ],
      context:
        'Menggabungkan ekonomi teknik penerbangan—membandingkan Total Operating Cost Seaplane vs Landplane (DHC-6 Twin Otter & Cessna 208B)—dengan Indonesian Aerial Firefighting Framework (IAFF) mencakup 39 pesawat dari 11 operator.',
      approach: [
        'Mengukur penalti biaya seaplane (+28,5% pada DHC-6-300, +36,4% pada Cessna 208B), hambatan jelajah, penurunan muatan berguna, serta faktor korosi air asin 1,24x–1,28x.',
        'Memodelkan fisika siklus penjatuhan air, kurva crossover jarak, dan kerangka kepatuhan 5-Gate Water Aerodrome & Scooping Site.',
        'Melatih model ML pada 12.000 sampel sortie (Random Forest & HistGradientBoosting) untuk memprediksi debit air, durasi turnaround, dan kelayakan keselamatan misi.',
        'Menyediakan valuasi keuangan multi-tahun (EBITDA, NPV, IRR, BEP) dalam dashboard Streamlit + SQL yang teruji otomatis dengan Pytest.',
      ],
    },
  },
  fuel: {
    link: 'https://github.com/BruhBruh149/Vehicle-Fuel-Efficiency-Classification',
    image: '',
    tags: ['Python 3.10', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'CatBoost', 'Streamlit'],
    en: {
      meta: 'MACHINE LEARNING · JUL 2026',
      title: 'Vehicle Fuel Efficiency Classification',
      linkLabel: 'Open GitHub Repository',
      metrics: [
        { label: 'Dataset Size', value: '10,000 Trip Records' },
        { label: 'Best Model', value: 'Random Forest' },
        { label: 'Accuracy', value: '90.60% (Balanced 91.18%)' },
        { label: 'F1 Macro', value: '0.892' },
      ],
      context:
        'Developed as the IS411 Data Modeling final project at Universitas Multimedia Nusantara to classify vehicle trips into four fuel efficiency bands (Poor, Average, Good, Excellent).',
      approach: [
        'Engineered features across vehicle type, fuel type, trip distance, duration, average speed, and base mileage.',
        'Benchmarked 6 classification algorithms: Dummy Classifier, Logistic Regression, Extra Trees, CatBoost, XGBoost, and Random Forest.',
        'Selected Random Forest as the top performer (90.60% accuracy, 0.892 F1 Macro) and packaged interactive inference in Streamlit.',
      ],
    },
    id: {
      meta: 'MACHINE LEARNING · JUL 2026',
      title: 'Klasifikasi Efisiensi Bahan Bakar Kendaraan',
      linkLabel: 'Buka Repositori GitHub',
      metrics: [
        { label: 'Ukuran Dataset', value: '10.000 Data Perjalanan' },
        { label: 'Model Terbaik', value: 'Random Forest' },
        { label: 'Akurasi', value: '90,60% (Balanced 91,18%)' },
        { label: 'F1 Macro', value: '0,892' },
      ],
      context:
        'Dikembangkan sebagai proyek akhir mata kuliah IS411 Data Modeling di Universitas Multimedia Nusantara untuk mengklasifikasikan perjalanan kendaraan ke dalam empat kelas efisiensi (Poor, Average, Good, Excellent).',
      approach: [
        'Mengolah fitur tipe kendaraan, jenis bahan bakar, jarak tempuh, durasi perjalanan, kecepatan rata-rata, dan konsumsi dasar.',
        'Membandingkan 6 algoritma klasifikasi: Dummy Classifier, Logistic Regression, Extra Trees, CatBoost, XGBoost, dan Random Forest.',
        'Menetapkan Random Forest sebagai model terbaik (akurasi 90,60%, F1 Macro 0,892) dan menyajikannya lewat antarmuka Streamlit.',
      ],
    },
  },
  myumn: {
    link: 'https://www.figma.com/proto/M1KvYiQFkZBZu08jWlBUU8/ReDesign-MyUMN?node-id=0-1&t=c3FgkaqKvBR9SQeN-1',
    image: 'Images/My UMN.png',
    tags: ['Figma', 'UI/UX Redesign', 'Information Architecture', 'Web Design'],
    en: {
      meta: 'UI/UX CONCEPT · 2026',
      title: 'My UMN Website Redesign Concept',
      linkLabel: 'Open Figma Prototype',
      metrics: [
        { label: 'Scope', value: 'Student Portal Web' },
        { label: 'Role', value: 'UI/UX Designer' },
      ],
      context:
        'Conceptual redesign of the My UMN academic portal at Universitas Multimedia Nusantara aimed at reducing visual clutter and making key academic workflows faster to navigate.',
      approach: [
        'Restructured navigation hierarchy so schedules, grades, and campus announcements are reachable in fewer clicks.',
        'Applied modern card spacing, consistent typography, and clearer status indicators across desktop views.',
      ],
    },
    id: {
      meta: 'KONSEP UI/UX · 2026',
      title: 'Konsep Redesign Website My UMN',
      linkLabel: 'Buka Prototipe Figma',
      metrics: [
        { label: 'Cakupan', value: 'Portal Akademik Web' },
        { label: 'Peran', value: 'UI/UX Designer' },
      ],
      context:
        'Konsep perancangan ulang portal akademik My UMN di Universitas Multimedia Nusantara untuk mengurangi kepadatan visual dan mempercepat akses ke menu utama mahasiswa.',
      approach: [
        'Menata ulang hierarki navigasi agar jadwal kuliah, nilai, dan pengumuman kampus dapat diakses lebih ringkas.',
        'Menerapkan tata letak kartu modern, tipografi konsisten, dan indikator status yang lebih jelas.',
      ],
    },
  },
  muslim: {
    link: 'https://www.figma.com/design/R3j25b6GtAG3HjKzoqVYAt/Daily-Muslim?node-id=0-1&p=f&t=j99Dkx2HhL6BU7BL-0',
    image: 'Images/Daily Muslim.png',
    tags: ['Figma', 'Mobile UI', 'User Flow'],
    en: {
      meta: 'UI/UX DESIGN · 2022',
      title: 'Daily Muslim Redesign',
      linkLabel: 'Open Figma Design',
      metrics: [
        { label: 'Platform', value: 'Mobile Application' },
        { label: 'Role', value: 'Application Designer' },
      ],
      context:
        'Redesigned an established daily worship mobile application to streamline core navigation and organize layered content cleanly.',
      approach: [
        'Simplified primary bottom navigation and grouped daily utilities into predictable visual cards.',
        'Refined spacing and typographic contrast for comfortable daily reading.',
      ],
    },
    id: {
      meta: 'DESAIN UI/UX · 2022',
      title: 'Redesign Aplikasi Daily Muslim',
      linkLabel: 'Buka Desain Figma',
      metrics: [
        { label: 'Platform', value: 'Aplikasi Mobile' },
        { label: 'Peran', value: 'Application Designer' },
      ],
      context:
        'Perancangan ulang aplikasi mobile ibadah harian untuk merapikan navigasi inti dan menyusun lapisan konten secara lebih teratur.',
      approach: [
        'Menyederhanakan navigasi utama serta mengelompokkan fitur harian ke dalam kartu visual yang mudah dipindai.',
        'Menyesuaikan jarak antar-elemen dan kontras tipografi untuk kenyamanan baca harian.',
      ],
    },
  },
  classroom: {
    link: 'https://www.figma.com/proto/p62lsXWkwwtkTjUUqolZ8o/Class-Room?node-id=4-82&starting-point-node-id=4%3A85&t=nezFpP0EvPx7cDmV-1',
    image: 'Images/Classroom.png',
    tags: ['Figma', 'Wireframing', 'Prototyping', 'Mobile UI'],
    en: {
      meta: 'UI/UX DESIGN · 2022',
      title: 'Class Room Concept',
      linkLabel: 'Open Figma Prototype',
      metrics: [
        { label: 'Platform', value: 'Education App Concept' },
        { label: 'Role', value: 'Application Designer' },
      ],
      context:
        'Designed a conceptual self-study mobile education application focused on clean navigation and distraction-free course progression.',
      approach: [
        'Built low-to-high fidelity wireframes and interactive Figma flows connecting class lists, materials, and assignments.',
        'Prioritized clear hierarchy to support independent student workflows.',
      ],
    },
    id: {
      meta: 'DESAIN UI/UX · 2022',
      title: 'Konsep Aplikasi Class Room',
      linkLabel: 'Buka Prototipe Figma',
      metrics: [
        { label: 'Platform', value: 'Konsep Aplikasi Edukasi' },
        { label: 'Peran', value: 'Application Designer' },
      ],
      context:
        'Merancang konsep aplikasi edukasi belajar mandiri yang berfokus pada navigasi bersih serta alur materi tanpa distraksi.',
      approach: [
        'Menyusun wireframe hingga prototipe interaktif Figma yang menghubungkan daftar kelas, materi, dan tugas.',
        'Mengutamakan hierarki informasi yang jelas untuk mendukung alur belajar mandiri.',
      ],
    },
  },
};

let currentLang = 'en';
let activeCaseId = null;

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initScrollProgress();
  initNavbar();
  initMobileNav();
  initScrollReveal();
  initCounters();
  initProjectFilters();
  initCaseStudyDrawer();
  initCopyButtons();
  initContactForm();
  initSmoothSections();
});

function initI18n() {
  const saved = localStorage.getItem('hif_lang');
  const initialLang = saved === 'id' || saved === 'en' ? saved : 'en';
  applyLanguage(initialLang, false);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.dataset.lang;
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang, true);
      }
    });
  });
}

function applyLanguage(lang, animate) {
  const dict = translations[lang] || translations.en;
  currentLang = lang;
  localStorage.setItem('hif_lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  const swapText = () => {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    if (activeCaseId) {
      renderCaseStudy(activeCaseId);
    }
  };

  if (animate) {
    document.body.classList.add('lang-switching');
    setTimeout(() => {
      swapText();
      document.body.classList.remove('lang-switching');
    }, 120);
  } else {
    swapText();
  }
}

function initScrollProgress() {
  const bar = document.getElementById('flightProgressBar');
  const hudAlt = document.getElementById('hudAltitude');
  const navbar = document.getElementById('navbar');
  const heroSection = document.getElementById('home');
  const heroBg = heroSection?.querySelector('.hero-bg');

  let maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  let lastAltText = '';
  let isScrolled = false;
  let ticking = false;

  const recalcBounds = () => {
    maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  };

  const renderFrame = () => {
    ticking = false;
    const y = window.scrollY;
    const ratio = Math.min(Math.max(y / maxScroll, 0), 1);

    if (bar) {
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (hudAlt) {
      const alt = Math.round((5000 + ratio * 33000) / 100) * 100;
      const formatted = alt.toLocaleString('en-US');
      if (formatted !== lastAltText) {
        lastAltText = formatted;
        hudAlt.textContent = formatted;
      }
    }

    const nextScrolled = y > 24;
    if (navbar && nextScrolled !== isScrolled) {
      isScrolled = nextScrolled;
      navbar.classList.toggle('scrolled', nextScrolled);
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(renderFrame);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    recalcBounds();
    onScroll();
  }, { passive: true });
  window.addEventListener('load', recalcBounds, { once: true });

  if (heroSection && heroBg) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        heroBg.classList.toggle('is-paused', !entries[0].isIntersecting);
      },
      { threshold: 0 }
    );
    heroObserver.observe(heroSection);
  }

  recalcBounds();
  renderFrame();
}

function initNavbar() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const sections = document.querySelectorAll('section[id]');
  const hudWaypoint = document.getElementById('hudWaypoint');
  const waypointMap = {
    home: 'DEP',
    about: 'PRFL',
    projects: 'PROJ',
    skills: 'INST',
    experience: 'LOG',
    certifications: 'CERT',
    contact: 'COMM',
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
          if (hudWaypoint && waypointMap[id]) {
            hudWaypoint.textContent = waypointMap[id];
          }
        }
      });
    },
    { rootMargin: '-38% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-value[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 900;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString('en-US');
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  const archiveBlock = document.getElementById('archiveBlock');
  const archiveRows = document.querySelectorAll('.archive-row');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.remove('filter-animating');
        if (match) {
          card.classList.remove('is-hidden');
          card.classList.add('visible');
          void card.offsetWidth;
          card.classList.add('filter-animating');
        } else {
          card.classList.add('is-hidden');
        }
      });

      let visibleArchive = 0;
      archiveRows.forEach((row) => {
        const match = filter === 'all' || row.dataset.category === filter;
        row.classList.toggle('is-hidden', !match);
        if (match) visibleArchive += 1;
      });
      archiveBlock?.classList.toggle('is-hidden', visibleArchive === 0);
      window.dispatchEvent(new Event('resize'));
    });
  });
}

function initCaseStudyDrawer() {
  const drawer = document.getElementById('caseDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const closeBtn = document.getElementById('drawerClose');
  if (!drawer || !backdrop) return;

  const openDrawer = (projectId) => {
    if (!caseStudies[projectId]) return;
    activeCaseId = projectId;
    renderCaseStudy(projectId);
    drawer.classList.add('open');
    backdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeDrawer = () => {
    activeCaseId = null;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-project]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      if (e.target.closest('.project-link-arrow')) return;
      openDrawer(trigger.dataset.project);
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (document.activeElement?.classList.contains('project-link-arrow')) return;
        e.preventDefault();
        openDrawer(trigger.dataset.project);
      }
    });
  });

  closeBtn?.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

function renderCaseStudy(projectId) {
  const study = caseStudies[projectId];
  if (!study) return;
  const copy = study[currentLang] || study.en;

  const metaEl = document.getElementById('drawerMeta');
  const titleEl = document.getElementById('drawerTitle');
  const imageWrap = document.getElementById('drawerImageWrap');
  const imageEl = document.getElementById('drawerImage');
  const metricsEl = document.getElementById('drawerMetrics');
  const contextEl = document.getElementById('drawerContext');
  const approachEl = document.getElementById('drawerApproach');
  const tagsEl = document.getElementById('drawerTags');
  const linkEl = document.getElementById('drawerLink');
  const linkLabelEl = document.getElementById('drawerLinkLabel');

  if (metaEl) metaEl.textContent = copy.meta;
  if (titleEl) titleEl.textContent = copy.title;
  if (contextEl) contextEl.textContent = copy.context;
  if (linkEl) linkEl.href = study.link;
  if (linkLabelEl) linkLabelEl.textContent = copy.linkLabel;

  if (imageWrap && imageEl) {
    if (study.image) {
      imageEl.src = study.image;
      imageEl.alt = copy.title;
      imageWrap.classList.remove('is-hidden');
    } else {
      imageWrap.classList.add('is-hidden');
      imageEl.removeAttribute('src');
    }
  }

  if (metricsEl) {
    metricsEl.innerHTML = copy.metrics
      .map((m) => `<div class="drawer-metric-box"><span>${m.label}</span><strong>${m.value}</strong></div>`)
      .join('');
  }

  if (approachEl) {
    approachEl.innerHTML = copy.approach.map((item) => `<li>${item}</li>`).join('');
  }

  if (tagsEl) {
    tagsEl.innerHTML = study.tags.map((t) => `<span class="tag">${t}</span>`).join('');
  }
}

function initCopyButtons() {
  document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = value;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }

      const dict = translations[currentLang] || translations.en;
      btn.textContent = dict['contact.copied'];
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = (translations[currentLang] || translations.en)['contact.copy'];
        btn.classList.remove('copied');
      }, 2000);
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('formToast');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    const mailtoLink = form.closest('.contact-grid')
      ?.querySelector('a[href^="mailto"]')?.getAttribute('href');

    if (toast) {
      toast.textContent = (translations[currentLang] || translations.en)['contact.toast'];
    }

    if (mailtoLink) {
      const baseEmail = mailtoLink.split('?')[0];
      window.location.href = `${baseEmail}?subject=${subject}&body=${body}`;
    }

    form.reset();
    setTimeout(() => {
      if (toast) toast.textContent = '';
    }, 5000);
  });
}

function initSmoothSections() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}
