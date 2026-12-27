import { DEFAULT_LOCALE, type Locale } from "../lib/i18n";

export interface WorkEntry {
  id: string;
  title: string;
  summary: string;
  image?: { src: string; alt: string };
}

export interface ExperienceEntry {
  companyId: "lynqify" | "krubkrong" | "tenbox" | "asurraa";
  company: string;
  role: string;
  dates: string;
  summary: string;
}

export interface EducationEntry {
  school: string;
  program: string;
  dates: string;
}

export interface SkillGroup {
  label: string;
  value: string;
}

export type StoryNavId = "work" | "experience" | "blogs" | "contact";

export interface PortfolioContent {
  siteMeta: {
    name: string;
    role: string;
    availability: string;
    title: string;
    description: string;
    location: string;
    email: string;
    phone: string;
    links: readonly { label: string; href: string }[];
  };
  nav: {
    skipToContent: string;
    sectionsAria: string;
    primaryAria: string;
    sectionsMenu: string;
    menu: string;
    languageAria: string;
    items: readonly { id: StoryNavId; label: string }[];
  };
  hero: {
    subline: string;
    primaryAction: string;
    secondaryAction: string;
    pauseMotion: string;
    playMotion: string;
  };
  work: {
    title: string;
    technologyStackLabel: string;
    emptyState: string;
    entries: readonly WorkEntry[];
  };
  experience: {
    title: string;
    educationHeading: string;
    entries: readonly ExperienceEntry[];
    education: readonly EducationEntry[];
    skills: readonly SkillGroup[];
    resume: {
      label: string;
      actionLabel: string;
      ariaLabel: string;
      fileName: string;
    };
  };
  blogs: {
    title: string;
    pageTitleSuffix: string;
    actionLabel: string;
    pageDescription: string;
    backHome: string;
    allBlogs: string;
    backToAllBlogs: string;
    comingSoon: string;
    inProgressBody: string;
    emptyState: string;
    notFoundTitle: string;
    languagesLabel: string;
    availableInPrefix: string;
    fallbackNotice: (contentLanguageName: string) => string;
    previewImage: string;
    imagePreviewLabel: string;
    closePreview: string;
  };
  contact: {
    title: string;
    email: {
      copyAria: string;
      copied: string;
      failed: string;
    };
    phone: {
      copyAria: string;
      copied: string;
      failed: string;
    };
  };
  footer: {
    top: string;
  };
  error: {
    statusLabel: string;
    defaultTitle: string;
    defaultDetails: string;
    notFoundDetails: string;
    backHome: string;
  };
}

const SHARED_PROFILE = {
  name: "Sovann EN",
  email: "sovannen72@gmail.com",
  phone: "+855 95 892 644",
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sovann-en-12408721b/",
    },
  ],
  resumeFileName: "Sovann-EN-Resume.pdf",
} as const;

const PORTFOLIO_CONTENT: Record<Locale, PortfolioContent> = {
  en: {
    siteMeta: {
      ...SHARED_PROFILE,
      role: "Software Engineer",
      availability: "Open for work",
      title: "Sovann EN — Software Engineer",
      description:
        "Sovann EN is a software engineer in Phnom Penh building web and mobile apps, dashboards, and backend APIs. Open for work.",
      location: "Phnom Penh, Cambodia",
    },
    nav: {
      skipToContent: "Skip to main content",
      sectionsAria: "Page sections",
      primaryAria: "Primary",
      sectionsMenu: "Sections",
      menu: "Menu",
      languageAria: "Change language",
      items: [
        { id: "work", label: "Work" },
        { id: "experience", label: "Experience" },
        { id: "blogs", label: "Blogs" },
        { id: "contact", label: "Contact" },
      ],
    },
    hero: {
      subline:
        "I build web and mobile apps, e-commerce platforms, dashboards, and the backend APIs behind them.",
      primaryAction: "Selected work",
      secondaryAction: "Experience",
      pauseMotion: "Pause background motion",
      playMotion: "Play background motion",
    },
    work: {
      title: "Selected works.",
      technologyStackLabel: "Technology stack",
      emptyState: "Project case studies are being updated.",
      entries: [
        {
          id: "lynqify",
          title: "Lynqify",
          summary:
            "Contractor business and estimating software. I developed the customer portal, admin dashboard, and editor.",
        },
        {
          id: "bus-system",
          title: "Bus System",
          summary:
            "A platform where passengers reserve bus seats and operators manage routes, schedules, and ticketing.",
        },
        {
          id: "lefut",
          title: "LeFut",
          summary:
            "An unpublished Flutter web app I built to split the cost of football matches.",
        },
        {
          id: "krubkrong",
          title: "Krubkrong",
          summary:
            "A retail POS, inventory, and e-commerce platform. I rebuilt the storefront in React and developed APIs.",
        },
        {
          id: "osia",
          title: "OSIA",
          summary:
            "A Taiwan-based e-commerce platform for everyday goods. I worked on its frontend as a freelance developer.",
        },
        {
          id: "tenbox",
          title: "Tenbox",
          summary:
            "A B2B wholesale marketplace in Cambodia. I worked across the Flutter app, web portals, and APIs.",
        },
        {
          id: "k-inspector-app",
          title: "K-Inspector App",
          summary:
            "A factory inspection app for K Cement where inspectors check machinery and track maintenance status.",
        },
        {
          id: "wmc-app",
          title: "WMC App",
          summary:
            "A mobile app for the Women’s Media Centre of Cambodia featuring live radio, podcasts, and videos.",
        },
      ],
    },
    experience: {
      title: "Experience.",
      educationHeading: "Education",
      entries: [
        {
          companyId: "lynqify",
          company: "Lynqify",
          role: "Mid-Level Frontend Developer",
          dates: "Jun – Nov 2026",
          summary:
            "Developed the primary portal and internal admin dashboards. Maintained a custom Tiptap editor library and improved responsiveness across core user flows.",
        },
        {
          companyId: "krubkrong",
          company: "Krubkrong",
          role: "Full Stack Developer",
          dates: "Jan 2025 – Jun 2026",
          summary:
            "Rebuilt an e-commerce storefront in React and developed NestJS APIs. Added interactive dashboard charts and integrated Strapi for a client website.",
        },
        {
          companyId: "tenbox",
          company: "Tenbox",
          role: "Full Stack Developer",
          dates: "Apr 2023 – Dec 2024",
          summary:
            "Developed Flutter e-commerce apps and NestJS APIs, and improved customer and admin portals in Next.js. Managed releases to the App Store and Google Play.",
        },
        {
          companyId: "asurraa",
          company: "Asurraa",
          role: "Mobile Developer",
          dates: "Nov 2022 – Sep 2023",
          summary:
            "Contributed to four Flutter app projects, led the mobile team, and mentored three interns.",
        },
        {
          companyId: "asurraa",
          company: "Asurraa",
          role: "Mobile Developer Intern",
          dates: "Sep – Nov 2022",
          summary:
            "Worked with senior developers on mobile apps and gained hands-on experience with Agile and Git.",
        },
      ],
      education: [
        {
          school: "Royal University of Phnom Penh",
          program: "Bachelor’s in Computer Science",
          dates: "May 2024",
        },
        {
          school: "Institute of Science and Technology Advanced Development",
          program: "Linux Foundation short course",
          dates: "Jun 2023",
        },
      ],
      skills: [
        {
          label: "Web and mobile",
          value: "React, Next.js, TypeScript, Flutter, Dart",
        },
        {
          label: "Backend and data",
          value: "NestJS, Strapi, PostgreSQL, Firebase, Supabase",
        },
        {
          label: "Languages",
          value: "Native Khmer\n6.5 IELTS English\nA1 French",
        },
      ],
      resume: {
        label: "Resume",
        actionLabel: "Download PDF",
        ariaLabel: "Download PDF resume",
        fileName: SHARED_PROFILE.resumeFileName,
      },
    },
    blogs: {
      title: "Blogs.",
      pageTitleSuffix: "Blogs",
      actionLabel: "Continue reading",
      pageDescription:
        "Notes on software architecture, engineering workflows, and tools worth learning.",
      backHome: "Home",
      allBlogs: "All blogs",
      backToAllBlogs: "Back to all blogs",
      comingSoon: "Coming soon",
      inProgressBody:
        "This article is currently in progress and will be published soon.",
      emptyState: "Articles are currently being written.",
      notFoundTitle: "Not found",
      languagesLabel: "Supported languages",
      availableInPrefix: "Available in",
      fallbackNotice: (lang) =>
        `This article is not yet available in English. Showing the ${lang} version.`,
      previewImage: "Open image preview",
      imagePreviewLabel: "Image preview",
      closePreview: "Close image preview",
    },
    contact: {
      title: "Contact.",
      email: {
        copyAria: "Copy email address",
        copied: "Copied email address.",
        failed: "Could not copy email address.",
      },
      phone: {
        copyAria: "Copy phone number",
        copied: "Copied phone number.",
        failed: "Could not copy phone number.",
      },
    },
    footer: {
      top: "Top",
    },
    error: {
      statusLabel: "Status",
      defaultTitle: "Error",
      defaultDetails: "An unexpected error occurred.",
      notFoundDetails: "The requested page could not be found.",
      backHome: "Back to home",
    },
  },

  km: {
    siteMeta: {
      ...SHARED_PROFILE,
      role: "វិស្វករសូហ្វវែរ",
      availability: "បើកទទួលការងារ",
      title: "Sovann EN — វិស្វករសូហ្វវែរ",
      description:
        "Sovann EN គឺជាវិស្វករសូហ្វវែរនៅភ្នំពេញ ដែលអភិវឌ្ឍកម្មវិធីវេប និងទូរស័ព្ទ ផ្ទាំងគ្រប់គ្រង និង Backend API។ បើកទទួលការងារ។",
      location: "ភ្នំពេញ កម្ពុជា",
    },
    nav: {
      skipToContent: "រំលងទៅខ្លឹមសារសំខាន់",
      sectionsAria: "ផ្នែកនៃទំព័រ",
      primaryAria: "ម៉ឺនុយមេ",
      sectionsMenu: "ផ្នែក",
      menu: "ម៉ឺនុយ",
      languageAria: "ប្តូរភាសា",
      items: [
        { id: "work", label: "ស្នាដៃ" },
        { id: "experience", label: "បទពិសោធន៍" },
        { id: "blogs", label: "អត្ថបទ" },
        { id: "contact", label: "ទំនាក់ទំនង" },
      ],
    },
    hero: {
      subline:
        "ខ្ញុំអភិវឌ្ឍកម្មវិធីវេប និងទូរស័ព្ទ ប្រព័ន្ធពាណិជ្ជកម្មអេឡិចត្រូនិក ផ្ទាំងគ្រប់គ្រង និង Backend API នៅពីក្រោយប្រព័ន្ធទាំងនោះ។",
      primaryAction: "ការងារចាស់ៗ",
      secondaryAction: "បទពិសោធន៍",
      pauseMotion: "ផ្អាកចលនាផ្ទៃខាងក្រោយ",
      playMotion: "លេងចលនាផ្ទៃខាងក្រោយ",
    },
    work: {
      title: "ការងារចាស់ៗ",
      technologyStackLabel: "បច្ចេកវិទ្យាដែលបានប្រើ",
      emptyState: "កំពុងធ្វើបច្ចុប្បន្នភាពករណីសិក្សាគម្រោង។",
      entries: [
        {
          id: "lynqify",
          title: "Lynqify",
          summary:
            "កម្មវិធីគ្រប់គ្រងអាជីវកម្ម និងការប៉ាន់ស្មានតម្លៃសម្រាប់អ្នកម៉ៅការ។ ខ្ញុំបានអភិវឌ្ឍផតថលអតិថិជន ផ្ទាំងគ្រប់គ្រង និងកម្មវិធីកែសម្រួលអត្ថបទ។",
        },
        {
          id: "bus-system",
          title: "Bus System",
          summary:
            "ប្រព័ន្ធដែលអ្នកដំណើរអាចកក់កៅអីឡានក្រុង និងក្រុមហ៊ុនដឹកជញ្ជូនអាចគ្រប់គ្រងផ្លូវធ្វើដំណើរ កាលវិភាគ និងសំបុត្រ។",
        },
        {
          id: "lefut",
          title: "LeFut",
          summary:
            "កម្មវិធីវេប Flutter ដែលមិនទាន់ផ្សព្វផ្សាយ ដែលខ្ញុំបានបង្កើតឡើងសម្រាប់បែងចែកថ្លៃលេងបាល់ទាត់។",
        },
        {
          id: "krubkrong",
          title: "Krubkrong",
          summary:
            "ប្រព័ន្ធ POS គ្រប់គ្រងស្តុក និងពាណិជ្ជកម្មអេឡិចត្រូនិកសម្រាប់លក់រាយ។ ខ្ញុំបានអភិវឌ្ឍហាងអនឡាញឡើងវិញដោយ React និងសរសេរ API។",
        },
        {
          id: "osia",
          title: "OSIA",
          summary:
            "ប្រព័ន្ធពាណិជ្ជកម្មអេឡិចត្រូនិកនៅតៃវ៉ាន់សម្រាប់ទំនិញប្រើប្រាស់ប្រចាំថ្ងៃ។ ខ្ញុំបានអភិវឌ្ឍផ្នែក Frontend ក្នុងនាមជាអ្នកអភិវឌ្ឍន៍ឯករាជ្យ។",
        },
        {
          id: "tenbox",
          title: "Tenbox",
          summary:
            "ទីផ្សារលក់ដុំ B2B នៅកម្ពុជា។ ខ្ញុំបានធ្វើការលើកម្មវិធី Flutter ផតថលវេប និង API នានា។",
        },
        {
          id: "k-inspector-app",
          title: "K-Inspector App",
          summary:
            "កម្មវិធីត្រួតពិនិត្យរោងចក្រសម្រាប់ K Cement ដែលអ្នកត្រួតពិនិត្យអាចពិនិត្យគ្រឿងចក្រ និងតាមដានស្ថានភាពថែទាំ។",
        },
        {
          id: "wmc-app",
          title: "WMC App",
          summary:
            "កម្មវិធីទូរស័ព្ទសម្រាប់មជ្ឈមណ្ឌលព័ត៌មានស្ត្រីកម្ពុជា ដែលមានវិទ្យុផ្សាយផ្ទាល់ ផតខាស និងវីដេអូ។",
        },
      ],
    },
    experience: {
      title: "បទពិសោធន៍",
      educationHeading: "ការអប់រំ",
      entries: [
        {
          companyId: "lynqify",
          company: "Lynqify",
          role: "អ្នកអភិវឌ្ឍន៍ Frontend កម្រិតមធ្យម",
          dates: "មិថុនា – វិច្ឆិកា 2026",
          summary:
            "បានអភិវឌ្ឍផតថលសំខាន់ និងផ្ទាំងគ្រប់គ្រងផ្ទៃក្នុង។ បានថែទាំបណ្ណាល័យកម្មវិធីកែសម្រួល Tiptap ផ្ទាល់ខ្លួន និងកែលម្អភាពឆ្លើយតបលើលំហូរប្រើប្រាស់សំខាន់ៗ។",
        },
        {
          companyId: "krubkrong",
          company: "Krubkrong",
          role: "អ្នកអភិវឌ្ឍន៍ Full Stack",
          dates: "មករា 2025 – មិថុនា 2026",
          summary:
            "បានអភិវឌ្ឍហាងពាណិជ្ជកម្មអេឡិចត្រូនិកឡើងវិញដោយ React និងសរសេរ NestJS API។ បានបន្ថែមក្រាហ្វិកផ្ទាំងគ្រប់គ្រងអន្តរកម្ម និងភ្ជាប់ Strapi សម្រាប់គេហទំព័រអតិថិជន។",
        },
        {
          companyId: "tenbox",
          company: "Tenbox",
          role: "អ្នកអភិវឌ្ឍន៍ Full Stack",
          dates: "មេសា 2023 – ធ្នូ 2024",
          summary:
            "បានអភិវឌ្ឍកម្មវិធីពាណិជ្ជកម្មអេឡិចត្រូនិកដោយ Flutter កែលម្អផតថលអតិថិជន និងអ្នកគ្រប់គ្រងដោយ Next.js និងសរសេរ NestJS API។ បានគ្រប់គ្រងការដាក់ផ្សាយទៅកាន់ App Store និង Google Play។",
        },
        {
          companyId: "asurraa",
          company: "Asurraa",
          role: "អ្នកអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ",
          dates: "វិច្ឆិកា 2022 – កញ្ញា 2023",
          summary:
            "បានរួមចំណែកក្នុងគម្រោងកម្មវិធី Flutter ចំនួនបួន ដឹកនាំក្រុមអភិវឌ្ឍន៍ទូរស័ព្ទ និងណែនាំសិក្ខាកាមបីនាក់។",
        },
        {
          companyId: "asurraa",
          company: "Asurraa",
          role: "សិក្ខាកាមអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ",
          dates: "កញ្ញា – វិច្ឆិកា 2022",
          summary:
            "បានធ្វើការជាមួយអ្នកអភិវឌ្ឍន៍ជាន់ខ្ពស់លើកម្មវិធីទូរស័ព្ទ និងទទួលបានបទពិសោធន៍ផ្ទាល់ជាមួយ Agile និង Git។",
        },
      ],
      education: [
        {
          school: "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ",
          program: "បរិញ្ញាបត្រវិទ្យាសាស្ត្រកុំព្យូទ័រ",
          dates: "ឧសភា 2024",
        },
        {
          school: "វិទ្យាស្ថានវិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យាអភិវឌ្ឍន៍កម្រិតខ្ពស់ (ISTAD)",
          program: "វគ្គខ្លី Linux Foundation",
          dates: "មិថុនា 2023",
        },
      ],
      skills: [
        {
          label: "វេប និងទូរស័ព្ទ",
          value: "React, Next.js, TypeScript, Flutter, Dart",
        },
        {
          label: "Backend និងទិន្នន័យ",
          value: "NestJS, Strapi, PostgreSQL, Firebase, Supabase",
        },
        {
          label: "ភាសា",
          value: "ភាសាខ្មែរ (ភាសាកំណើត)\nភាសាអង់គ្លេស IELTS 6.5\nភាសាបារាំង A1",
        },
      ],
      resume: {
        label: "ប្រវត្តិរូបសង្ខេប",
        actionLabel: "ទាញយក PDF",
        ariaLabel: "ទាញយកប្រវត្តិរូបសង្ខេបជា PDF",
        fileName: SHARED_PROFILE.resumeFileName,
      },
    },
    blogs: {
      title: "អត្ថបទ",
      pageTitleSuffix: "អត្ថបទ",
      actionLabel: "បន្តអាន",
      pageDescription:
        "កំណត់ចំណាំអំពីស្ថាបត្យកម្មសូហ្វវែរ លំហូរការងារវិស្វកម្ម និងឧបករណ៍ដែលគួរសិក្សា។",
      backHome: "ទំព័រដើម",
      allBlogs: "អត្ថបទ",
      backToAllBlogs: "ត្រឡប់ទៅអត្ថបទទាំងអស់",
      comingSoon: "ឆាប់ៗនេះ",
      inProgressBody:
        "អត្ថបទនេះកំពុងស្ថិតក្នុងដំណើរការសរសេរ ហើយនឹងត្រូវបានផ្សព្វផ្សាយក្នុងពេលឆាប់ៗនេះ។",
      emptyState: "កំពុងសរសេរអត្ថបទថ្មីៗ។",
      notFoundTitle: "រកមិនឃើញ",
      languagesLabel: "ភាសាដែលគាំទ្រ",
      availableInPrefix: "មានជាភាសា",
      fallbackNotice: (lang) =>
        `អត្ថបទនេះមិនទាន់មានជាភាសាខ្មែរទេ។ កំពុងបង្ហាញកំណែជាភាសា ${lang}។`,
      previewImage: "បើកមើលរូបភាពពេញ",
      imagePreviewLabel: "មើលរូបភាពពេញ",
      closePreview: "បិទការមើលរូបភាព",
    },
    contact: {
      title: "ទំនាក់ទំនង",
      email: {
        copyAria: "ចម្លងអាសយដ្ឋានអ៊ីមែល",
        copied: "បានចម្លងអាសយដ្ឋានអ៊ីមែល។",
        failed: "មិនអាចចម្លងអាសយដ្ឋានអ៊ីមែលបានទេ។",
      },
      phone: {
        copyAria: "ចម្លងលេខទូរស័ព្ទ",
        copied: "បានចម្លងលេខទូរស័ព្ទ។",
        failed: "មិនអាចចម្លងលេខទូរស័ព្ទបានទេ។",
      },
    },
    footer: {
      top: "ទៅលើ",
    },
    error: {
      statusLabel: "ស្ថានភាព",
      defaultTitle: "កំហុស",
      defaultDetails: "មានកំហុសមិនរំពឹងទុកបានកើតឡើង។",
      notFoundDetails: "រកមិនឃើញទំព័រដែលអ្នកបានស្នើសុំទេ។",
      backHome: "ត្រឡប់ទៅទំព័រដើម",
    },
  },

  fr: {
    siteMeta: {
      ...SHARED_PROFILE,
      role: "Ingénieur logiciel",
      availability: "Ouvert aux opportunités",
      title: "Sovann EN — Ingénieur logiciel",
      description:
        "Sovann EN est un ingénieur logiciel basé à Phnom Penh, qui conçoit des applications web et mobiles, des tableaux de bord et des API backend. Ouvert aux opportunités.",
      location: "Phnom Penh, Cambodge",
    },
    nav: {
      skipToContent: "Aller au contenu principal",
      sectionsAria: "Sections de la page",
      primaryAria: "Navigation principale",
      sectionsMenu: "Sections",
      menu: "Menu",
      languageAria: "Changer de langue",
      items: [
        { id: "work", label: "Projets" },
        { id: "experience", label: "Expérience" },
        { id: "blogs", label: "Blog" },
        { id: "contact", label: "Contact" },
      ],
    },
    hero: {
      subline:
        "Je conçois des applications web et mobiles, des plateformes e-commerce, des tableaux de bord et les API backend qui les alimentent.",
      primaryAction: "Projets sélectionnés",
      secondaryAction: "Expérience",
      pauseMotion: "Mettre en pause l’animation d’arrière-plan",
      playMotion: "Lancer l’animation d’arrière-plan",
    },
    work: {
      title: "Projets sélectionnés.",
      technologyStackLabel: "Technologies utilisées",
      emptyState: "Les études de cas sont en cours de mise à jour.",
      entries: [
        {
          id: "lynqify",
          title: "Lynqify",
          summary:
            "Logiciel de gestion et de devis pour entrepreneurs. J’ai développé le portail client, le tableau de bord d’administration et l’éditeur.",
        },
        {
          id: "bus-system",
          title: "Bus System",
          summary:
            "Plateforme permettant aux passagers de réserver des places de bus et aux opérateurs de gérer trajets, horaires et billetterie.",
        },
        {
          id: "lefut",
          title: "LeFut",
          summary:
            "Application web Flutter non publiée que j’ai conçue pour partager les frais des matchs de football.",
        },
        {
          id: "krubkrong",
          title: "Krubkrong",
          summary:
            "Plateforme retail de point de vente, gestion de stock et e-commerce. J’ai reconstruit la boutique en React et développé des API.",
        },
        {
          id: "osia",
          title: "OSIA",
          summary:
            "Plateforme e-commerce basée à Taïwan pour les produits du quotidien. J’ai travaillé sur le frontend en tant que développeur freelance.",
        },
        {
          id: "tenbox",
          title: "Tenbox",
          summary:
            "Place de marché B2B de vente en gros au Cambodge. J’ai travaillé sur l’application Flutter, les portails web et les API.",
        },
        {
          id: "k-inspector-app",
          title: "K-Inspector App",
          summary:
            "Application d’inspection d’usine pour K Cement permettant aux inspecteurs de contrôler les machines et de suivre la maintenance.",
        },
        {
          id: "wmc-app",
          title: "WMC App",
          summary:
            "Application mobile pour le Women’s Media Centre of Cambodia réunissant radio en direct, podcasts et vidéos.",
        },
      ],
    },
    experience: {
      title: "Expérience.",
      educationHeading: "Formation",
      entries: [
        {
          companyId: "lynqify",
          company: "Lynqify",
          role: "Développeur Frontend confirmé",
          dates: "Juin – Nov. 2026",
          summary:
            "Développement du portail principal et des tableaux de bord d’administration internes. Maintenance d’une bibliothèque d’éditeur Tiptap personnalisée et amélioration de la réactivité sur les parcours clés.",
        },
        {
          companyId: "krubkrong",
          company: "Krubkrong",
          role: "Développeur Full Stack",
          dates: "Janv. 2025 – Juin 2026",
          summary:
            "Refonte d’une boutique e-commerce en React et développement d’API NestJS. Ajout de graphiques interactifs sur les tableaux de bord et intégration de Strapi pour un site client.",
        },
        {
          companyId: "tenbox",
          company: "Tenbox",
          role: "Développeur Full Stack",
          dates: "Avr. 2023 – Déc. 2024",
          summary:
            "Développement d’applications e-commerce Flutter, amélioration des portails clients et administrateurs en Next.js et création d’API NestJS. Gestion des publications sur l’App Store et Google Play.",
        },
        {
          companyId: "asurraa",
          company: "Asurraa",
          role: "Développeur Mobile",
          dates: "Nov. 2022 – Sept. 2023",
          summary:
            "Contribution à quatre projets d’applications Flutter, encadrement de l’équipe mobile et mentorat de trois stagiaires.",
        },
        {
          companyId: "asurraa",
          company: "Asurraa",
          role: "Stagiaire Développeur Mobile",
          dates: "Sept. – Nov. 2022",
          summary:
            "Collaboration avec des développeurs seniors sur des applications mobiles et mise en pratique d’Agile et de Git.",
        },
      ],
      education: [
        {
          school: "Université royale de Phnom Penh",
          program: "Licence en informatique",
          dates: "Mai 2024",
        },
        {
          school: "Institute of Science and Technology Advanced Development",
          program: "Formation courte Linux Foundation",
          dates: "Juin 2023",
        },
      ],
      skills: [
        {
          label: "Web et mobile",
          value: "React, Next.js, TypeScript, Flutter, Dart",
        },
        {
          label: "Backend et données",
          value: "NestJS, Strapi, PostgreSQL, Firebase, Supabase",
        },
        {
          label: "Langues",
          value: "Khmer (langue maternelle)\nAnglais (IELTS 6,5)\nFrançais (A1)",
        },
      ],
      resume: {
        label: "CV",
        actionLabel: "Télécharger le PDF",
        ariaLabel: "Télécharger le CV au format PDF",
        fileName: SHARED_PROFILE.resumeFileName,
      },
    },
    blogs: {
      title: "Blog.",
      pageTitleSuffix: "Blog",
      actionLabel: "Continuer la lecture",
      pageDescription:
        "Notes sur l’architecture logicielle, les flux de travail en ingénierie et les outils qui valent la peine d’être appris.",
      backHome: "Accueil",
      allBlogs: "Tous les articles",
      backToAllBlogs: "Retour à tous les articles",
      comingSoon: "Bientôt disponible",
      inProgressBody:
        "Cet article est en cours de rédaction et sera publié prochainement.",
      emptyState: "Les articles sont en cours de rédaction.",
      notFoundTitle: "Introuvable",
      languagesLabel: "Langues disponibles",
      availableInPrefix: "Disponible en",
      fallbackNotice: (lang) =>
        `Cet article n’est pas encore disponible en français. Affichage de la version en ${lang}.`,
      previewImage: "Ouvrir l’aperçu de l’image",
      imagePreviewLabel: "Aperçu de l’image",
      closePreview: "Fermer l’aperçu de l’image",
    },
    contact: {
      title: "Contact.",
      email: {
        copyAria: "Copier l’adresse e-mail",
        copied: "Adresse e-mail copiée.",
        failed: "Impossible de copier l’adresse e-mail.",
      },
      phone: {
        copyAria: "Copier le numéro de téléphone",
        copied: "Numéro de téléphone copié.",
        failed: "Impossible de copier le numéro de téléphone.",
      },
    },
    footer: {
      top: "Haut",
    },
    error: {
      statusLabel: "Statut",
      defaultTitle: "Erreur",
      defaultDetails: "Une erreur inattendue s’est produite.",
      notFoundDetails: "La page demandée est introuvable.",
      backHome: "Retour à l’accueil",
    },
  },
};

export function getPortfolioContent(locale: Locale = DEFAULT_LOCALE): PortfolioContent {
  return PORTFOLIO_CONTENT[locale] ?? PORTFOLIO_CONTENT[DEFAULT_LOCALE];
}

// Default-locale exports retained for compatibility with unused legacy components
export const SITE_META = PORTFOLIO_CONTENT[DEFAULT_LOCALE].siteMeta;
export const STORY_NAV = PORTFOLIO_CONTENT[DEFAULT_LOCALE].nav.items;
export const HERO_BRIEF = PORTFOLIO_CONTENT[DEFAULT_LOCALE].hero;
export const BLOGS_SECTION = PORTFOLIO_CONTENT[DEFAULT_LOCALE].blogs;
export const WORK_SECTION = PORTFOLIO_CONTENT[DEFAULT_LOCALE].work;
export const EXPERIENCE = PORTFOLIO_CONTENT[DEFAULT_LOCALE].experience.entries;
export const EDUCATION = PORTFOLIO_CONTENT[DEFAULT_LOCALE].experience.education;
export const SKILLS = PORTFOLIO_CONTENT[DEFAULT_LOCALE].experience.skills;
export const RESUME = PORTFOLIO_CONTENT[DEFAULT_LOCALE].experience.resume;
