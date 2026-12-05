(() => {
  "use strict";

  const WHATSAPP_CONFIG = {
    phone: "8801773743025",
    displayPhone: "+880 1773-743025",
    baseUrl: "https://wa.me/8801773743025"
  };
  const EMAIL_ADDRESS = "ihasib199@gmail.com";

  const translations = {
    bn: {
      navHome: "হোম", navAbout: "পরিচিতি", navSkills: "দক্ষতা", navServices: "সেবা", navProjects: "প্রজেক্ট", navEducation: "শিক্ষা", navContact: "যোগাযোগ",
      idxHome: "০০ // HOME", idxAbout: "০১ // ABOUT", idxSkills: "০২ // SKILLS", idxServices: "০৩ // SERVICES", idxProjects: "০৪ // PROJECTS", idxExperience: "০৫ // EXPERIENCE", idxEducation: "০৫ // EDUCATION", idxWhyMe: "০৬ // WHY ME", idxContact: "০৭ // CONTACT",
      hireMe: "চুক্তিতে আসুন", heroEyebrow: "প্রযুক্তি-কেন্দ্রিক • বাংলাদেশ", heroHeadline: "Idea থেকে Secure Digital Experience তৈরি করি।",
      heroBangla: "আপনার Idea থেকে বাস্তব Digital Solution — আধুনিক Technology, Creative Thinking এবং Security-First Approach-এর মাধ্যমে।",
      heroDescription: "আধুনিক Web Experience তৈরি, Cybersecurity নিয়ে গবেষণা এবং বুদ্ধিমান Technology-Driven System Development করি।",
      workTogether: "চলুন কাজ করি", exploreProjects: "প্রজেক্ট দেখুন", downloadCv: "অভিজ্ঞতা দেখুন",
      heroTerminalTitle: "TERMINAL", heroTerminalLine1: "whoami", heroTerminalLine2: "md-hasib-islam", heroTerminalLine3: "stack", heroTerminalLine4: "python, fastapi, next.js, react, postgresql, redis, docker, linux", heroTerminalLine5: "status", heroTerminalLine6: "available for work",
      heroHudYears: "Years XP", heroHudProjects: "Projects", heroHudClients: "Clients", heroHudUptime: "Uptime",
      heroTechPython: "Python", heroTechFastAPI: "FastAPI", heroTechReact: "React", heroTechNextJS: "Next.js", heroTechPostgres: "PostgreSQL", heroTechRedis: "Redis", heroTechDocker: "Docker", heroTechLinux: "Linux",
      aboutTitle: "আমার সম্পর্কে", aboutLead: "আমি মো. হাসিব ইসলাম, বাংলাদেশ থেকে Full-Stack Development, Cybersecurity, Network Security, Ethical Hacking এবং AI-powered System নিয়ে কাজ ও শেখার আগ্রহী একজন Technology-Focused Developer।",
      aboutBody: "আমার লক্ষ্য Practical Digital Solution তৈরি করা, নতুন Technology অন্বেষণ করা, Application Security শক্ত করা এবং নিজের Technical Capability ক্রমাগত উন্নত করা।",
      philosophy: "“Technology শুধু Code লেখা নয়। এটি বাস্তব সমস্যা সমাধান, Reliable System তৈরি এবং Meaningful Digital Experience তৈরির বিষয়।”",
      focusTitle: "Professional Focus", focusOne: "Full-Stack Development", focusOneSub: "Responsive ও Practical Web Application", focusTwo: "Application & Network Security", focusTwoSub: "Web Security ও Infrastructure Fundamentals", focusThree: "AI & Automation", focusThreeSub: "AI-assisted Workflow ও Local Agent System",
      radarTitle: "Professional Focus Radar", radarAxis1: "Full-Stack Development", radarAxis2: "Cybersecurity & Network", radarAxis3: "AI & Automation", radarVertex1Desc: "Full-stack web applications, APIs, databases, and modern frontend frameworks.", radarVertex2Desc: "Application security, network security, penetration testing concepts, and infrastructure hardening.", radarVertex3Desc: "AI-assisted development, local models, agent systems, and workflow automation.",
      capabilityKicker: "কর্মক্ষেত্র", capabilityTitle: "Professional Capability Map", capabilityDesc: "Portfolio-তে উল্লেখিত Focus-এর ওপর ভিত্তি করে Qualitative Capability Indicator। এগুলো Proficiency Score বা Job Claim নয়।", capabilityFullstack: "Full-stack development", capabilitySecurity: "Cybersecurity", capabilityAutomation: "AI ও Automation", capabilityInfrastructure: "Infrastructure ও Networking", capabilityCore: "মূল অনুশীলন", capabilityActive: "চলমান অন্বেষণ", capabilityFullstackDesc: "Responsive Interface, API, Database এবং Maintainable Application Architecture।", capabilitySecurityDesc: "Web Security, Network Fundamentals, Vulnerability Concepts এবং Defensive Practice।", capabilityAutomationDesc: "AI-assisted Workflow, Local Model এবং Experimental Agent System।", capabilityInfrastructureDesc: "Linux, Docker, Network Fundamentals এবং Server Configuration।",
      networkKicker: "ডোমেনের সম্পর্ক", networkTitle: "Technology Network", networkDesc: "Professional Domain ও Technology-এর সম্পর্কের সহজ Text Alternative।", networkFullstack: "Full-stack", networkCybersecurity: "Cybersecurity", networkAI: "AI Systems", networkInfra: "Infrastructure", networkFullstackDesc: "Frontend, Backend, API, Database এবং Application Architecture।", networkSecurityDesc: "Web Security, Network Security ও Defensive Application Practice।", networkAIDesc: "Local AI, AI Agent ও Workflow Automation।", networkInfraDesc: "Networking, Linux, Docker ও Server Fundamentals।",
      skillsTitle: "Technical Toolkit", frontendTitle: "Frontend Development", frontendDesc: "Semantic, Responsive এবং Accessible Interface.", responsive: "Responsive Web Design", uiux: "UI/UX Implementation",
      backendTitle: "Backend Development", backendDesc: "Practical API এবং Maintainable Server-Side Foundation.", authentication: "Authentication", backendArch: "Backend Architecture",
      infraTitle: "Database & Infrastructure", infraDesc: "Data, Container, Linux Environment ও Version Control।", securityTitle: "Cybersecurity", securityDesc: "Security Testing Concepts ও Defensive Application Practice।",
      webSecurity: "Web Application Security", networkSecurity: "Network Security", pentest: "Penetration Testing Concepts", vuln: "Vulnerability Assessment",
      aiTitle: "AI & Automation", aiDesc: "Experimental Agent, Local Model ও Reusable Workflow।",
      servicesTitle: "আমি কীভাবে সাহায্য করতে পারি", serviceOne: "Full-Stack Web Development", serviceOneDesc: "Responsive Frontend, Backend API Integration এবং Database-Connected Application।",
      serviceTwo: "Website Development & Redesign", serviceTwoDesc: "Business Website, Personal Portfolio, Landing Page এবং Modern UI/UX Implementation।",
      serviceThree: "Cybersecurity & Security Assessment", serviceThreeDesc: "Basic Web Assessment, Configuration Review, Vulnerability Identification ও Security Guidance।",
      serviceFour: "Network & Infrastructure", serviceFourDesc: "Network Fundamentals, Linux Server, Docker Infrastructure এবং Basic Server Configuration।",
      serviceFive: "AI Agent & Automation Systems", serviceFiveDesc: "AI-assisted Workflow, Agent Architecture Experiment, Local Integration ও Productivity Automation।",
      serviceScope: "কাজের পরিধি ও Deliverable Project Requirement অনুযায়ী নির্ধারিত হবে।", discuss: "প্রজেক্ট নিয়ে আলোচনা <span aria-hidden=\"true\">↗</span>",
      projectsTitle: "নির্বাচিত প্রজেক্ট", projectOneCat: "Crypto Airdrop Discovery Platform",
      projectOneDesc: "Cryptocurrency Airdrop সুযোগ Discover, Organize এবং Manage করার জন্য তৈরি Technology-Driven Platform।", underDevelopment: "Development চলছে",
      projectTwoCat: "AI Agent & Project Intelligence", projectTwoDesc: "Portable Python-Based Agent যা Project Structure Analysis, Skill Discovery এবং AI-Powered Workflow-এ সহায়তা করে।",
      projectThreeCat: "AI Skills Management Ecosystem", projectThreeDesc: "Reusable AI Development Skill সংগঠিত করে AI-Assisted Workflow-এ Accessible রাখার উদ্যোগ।",
      projectFourCat: "Personal AI Assistant Concept", projectFourDesc: "Reusable Skill, Automation, Local AI Capability এবং Voice/UI Experience একত্রিত করার Experimental Assistant Concept।",
      publicRepo: "যাচাইকৃত Public Repository", illustrativeArt: "প্রজেক্টের ধারণামূলক গ্রাফিক", hunterDesc: "Cryptocurrency Airdrop Campaign খোঁজা, ট্র্যাক করা এবং বিশ্লেষণের জন্য Windows Desktop Application।",
      socDesc: "Security Log স্থানীয়ভাবে সংগ্রহ ও AI দিয়ে বিশ্লেষণের জন্য Local-First Assistant।",
      phishingDesc: "Email Header, Intent, URL এবং Attachment Feature দিয়ে Phishing Classification নিয়ে Experimental Python Project।",
      assistantDesc: "Local Intent Handling ও Speech Component-সহ একটি Proof-of-Concept Voice Command Pipeline।",
      viewRepository: "GitHub Repository দেখুন", assistantPrototype: "Public README-তে এটিকে Proof of Concept বলা হয়েছে।",
      noPublicRepo: "মিল আছে এমন Public Repository বা Live Demo যাচাই করা হয়নি।", localProject: "Local Project / Public Repository যাচাই করা হয়নি",
      conceptNoRepo: "Initiative বা Concept / মিল আছে এমন Public Repository পাওয়া যায়নি",
      experienceKicker: "অভিজ্ঞতা", experienceTitle: "Learning & Practice", experienceSummary: "ISP ও Networking Environment-এ কাজের Exposure",
      experienceDesc: "Internet Service Provider ও Networking Environment-এ Exposure।", experienceDisclaimer: "প্রায় সময়কাল জানানো হয়েছে; Job Title ও সুনির্দিষ্ট তারিখ দেওয়া হয়নি।",
      trainingTitle: "নির্বাচিত Training ও Learning", viewExperience: "অভিজ্ঞতার বিস্তারিত", viewTraining: "Training-এর বিস্তারিত",
      noteLabel: "Context", experienceNote: "Course Participation-কে Industry Certification হিসেবে দেখানো হয়নি।",
      educationTitle: "Academic Background", degree: "Bachelor of Science in Computer Science and Engineering", science: "Science", viewEducation: "শিক্ষার বিস্তারিত",
      whyKicker: "কেন আমি", whyTitle: "কেন আমার সাথে কাজ করবেন?", valueOne: "Security-conscious",
      valueOneDesc: "Overstated Guarantee ছাড়াই Implementation-এ Security বিবেচনা করি।", valueTwo: "Practical problem-solving",
      valueTwoDesc: "বাস্তব Project Requirement অনুযায়ী Useful Solution-এ Focus করি।", valueThree: "Modern technologies",
      valueThreeDesc: "Web, Infrastructure এবং AI Concept সুন্দরভাবে সংযুক্ত করি।", valueFour: "Continuous learning",
      valueFourDesc: "নতুন Technology Experiment ও Technical Skill উন্নত করি।", valueFive: "Clear communication",
      valueFiveDesc: "Transparent Conversation ও Maintainable Decision-এ Prioritize করি।", valueSix: "User-focused",
      valueSixDesc: "Usability, Readability, Responsiveness এবং Experience গুরুত্ব দিই।", viewBenefit: "উপকারিতা দেখুন",
      contactTitle: "আপনার পরবর্তী Project নিয়ে আলোচনা করতে চান?", contactLead: "আপনার মাথায় কোনো Project আছে?",
      nameLabel: "নাম", emailLabel: "ইমেইল", subjectLabel: "Subject", messageLabel: "বার্তা",
      projectTypeLabel: "প্রজেক্টের ধরন", projectTypePlaceholder: "প্রজেক্টের ধরন নির্বাচন করুন",
      projectTypeWeb: "Website Development", projectTypeFrontend: "Frontend Development", projectTypeBackend: "Backend Development",
      projectTypeCybersec: "Cybersecurity Consultation", projectTypeSecAssess: "Security Assessment", projectTypeAiAgent: "AI Agent Development",
      projectTypeAutomation: "Automation", projectTypeCollab: "Collaboration", projectTypeOther: "Other",
      sendMessage: "বার্তা প্রস্তুত করুন", sendViaEmail: "ইমেইলে পাঠান", emailConnectLabel: "ইমেইলে যোগাযোগ করুন",
      formNotice: "ফর্মটি আপনার ইমেইল অ্যাপে প্রস্তুত বার্তা খুলবে। চাইলে WhatsApp-এও বার্তা পাঠাতে পারেন।",
      emailOpened: "আপনার ইমেইল অ্যাপে বার্তাটি প্রস্তুত হয়েছে। পাঠাতে ইমেইল অ্যাপে Send দিন।",
      whatsappNotice: "\"WhatsApp-এ পাঠান\" ক্লিক করলে WhatsApp খুলবে প্রস্তুত বার্তার সাথে। আপনাকে WhatsApp-এ সেটি পর্যালোচনা করে Send দিতে হবে।",
      whatsappChat: "WhatsApp-এ চ্যাট করুন", whatsappChatLabel: "WhatsApp-এ চ্যাট করুন",
      whatsappSend: "WhatsApp-এ পাঠান", whatsappSendLabel: "WhatsApp-এ পাঠান",
      whatsappFloatLabel: "WhatsApp-এ যোগাযোগ করুন",
      whatsappGreeting: "হ্যালো হাসিব,",
      copyMessageLabel: "ম্যানুয়ালি কপি করার জন্য প্রস্তুত বার্তা", footerDescription: "Technology, Creativity এবং Continuous Learning-এর পথে এগিয়ে চলা।",
      copyMessage: "বার্তা কপি করুন",
      footerNavigate: "Navigation", footerConnect: "Connect", copyright: "Md. Hasib Islam. সর্বস্বত্ব সংরক্ষিত।",
      footerDesigned: "Passion দিয়ে Design ও Develop", themeLabel: "থিম", themeAuto: "স্বয়ংক্রিয়", themeDark: "ডার্ক", themeLight: "লাইট",
      motionLabel: "অ্যানিমেশন", motionSystem: "System Default", motionFull: "Full Motion", motionReduced: "Reduced Motion", scrollExplore: "আরও দেখতে স্ক্রল করুন",
      readMore: "আরও পড়ুন", viewSkills: "দক্ষতাগুলো দেখুন", viewService: "সেবার বিস্তারিত", viewDetails: "বিস্তারিত দেখুন", hideDetails: "বিস্তারিত লুকান",
      errorRequired: "এই ঘরটি পূরণ করুন।", errorEmail: "সঠিক Email Address দিন।", errorName: "নামে অন্তত ২টি অক্ষর দিন।",
      errorSubject: "Subject-এ অন্তত ৩টি অক্ষর দিন।", errorMessage: "বার্তায় অন্তত ১০টি অক্ষর দিন।",
      messageCopied: "বার্তা কপি হয়েছে। আপনি ই-মেইল, WhatsApp বা অন্য সেবায় পাঠাতে পারেন।",
      messageCopyFailed: "Automatic Copy করা যায়নি। নিচের Text Select করে Manual Copy করুন।",
      menuOpen: "মেনু খুলুন", menuClose: "মেনু বন্ধ করুন", settingsLabel: "Display Settings",
      skipContent: "মূল কনটেন্টে যান", navigationLabel: "প্রধান নেভিগেশন", languageLabel: "ভাষা",
      visualLabel: "HASIB পরিচিতি গ্রাফিক", backToTop: "উপরে যান", progressLabel: "পেজে পড়ার অগ্রগতি",
      rolesLabel: "Full-Stack Developer, Cybersecurity Specialist এবং AI Systems Builder",
      whatsappHint: "WhatsApp খুলবে প্রস্তুত বার্তার সাথে। আপনি পর্যালোচনা করে পাঠাবেন।",
      newsTitle: "Project & Tech Updates", newsLoading: "আপডেট লোড হচ্ছে…", newsError: "আপডেট লোড করা সম্ভব হয়নি।", newsEmpty: "কোনো আপডেট নেই।", newsUnverified: "Unverified", newsUnverifiedLabel: "This update has not been independently verified"
    },
    en: {
      navHome: "Home", navAbout: "About", navSkills: "Skills", navServices: "Services", navProjects: "Projects", navEducation: "Education", navContact: "Contact",
      idxHome: "00 // HOME", idxAbout: "01 // ABOUT", idxSkills: "02 // SKILLS", idxServices: "03 // SERVICES", idxProjects: "04 // PROJECTS", idxExperience: "05 // EXPERIENCE", idxEducation: "05 // EDUCATION", idxWhyMe: "06 // WHY ME", idxContact: "07 // CONTACT",
      hireMe: "Hire Me", heroEyebrow: "Technology-focused • Bangladesh", heroHeadline: "Turning Ideas Into Secure Digital Experiences.",
      heroBangla: "From your Idea to real Digital Solution — through modern Technology, Creative Thinking, and a Security-First Approach.",
      heroDescription: "I build modern web experiences, explore cybersecurity solutions, and develop intelligent technology-driven systems.",
      workTogether: "Let's Work Together", exploreProjects: "Explore My Projects", downloadCv: "View Experience",
      heroTerminalTitle: "TERMINAL", heroTerminalLine1: "whoami", heroTerminalLine2: "md-hasib-islam", heroTerminalLine3: "stack", heroTerminalLine4: "python, fastapi, next.js, react, postgresql, redis, docker, linux", heroTerminalLine5: "status", heroTerminalLine6: "available for work",
      heroHudYears: "Years XP", heroHudProjects: "Projects", heroHudClients: "Clients", heroHudUptime: "Uptime",
      heroTechPython: "Python", heroTechFastAPI: "FastAPI", heroTechReact: "React", heroTechNextJS: "Next.js", heroTechPostgres: "PostgreSQL", heroTechRedis: "Redis", heroTechDocker: "Docker", heroTechLinux: "Linux",
      aboutTitle: "Who I Am", aboutLead: "I am Md. Hasib Islam, a technology-focused developer from Bangladesh with interests spanning Full-Stack Development, Cybersecurity, Network Security, Ethical Hacking, and AI-powered systems.",
      aboutBody: "My focus is on building practical digital solutions, exploring emerging technologies, strengthening application security, and continuously improving my technical capabilities.",
      philosophy: "“Technology is not just about writing code. It is about solving real problems, building reliable systems, and creating meaningful digital experiences.”",
      focusTitle: "Professional Focus", focusOne: "Full-Stack Development", focusOneSub: "Responsive and practical web applications",
      focusTwo: "Application & Network Security", focusTwoSub: "Web security and infrastructure fundamentals",
      focusThree: "AI & Automation", focusThreeSub: "AI-assisted workflows and local agent systems",
      radarTitle: "Professional Focus Radar", radarAxis1: "Full-Stack Development", radarAxis2: "Cybersecurity & Network", radarAxis3: "AI & Automation", radarVertex1Desc: "Full-stack web applications, APIs, databases, and modern frontend frameworks.", radarVertex2Desc: "Application security, network security, penetration testing concepts, and infrastructure hardening.", radarVertex3Desc: "AI-assisted development, local models, agent systems, and workflow automation.",
      capabilityKicker: "Practice areas", capabilityTitle: "Professional Capability Map", capabilityDesc: "Qualitative capability indicators based on the portfolio's documented focus. They are not proficiency scores or employment claims.", capabilityFullstack: "Full-stack development", capabilitySecurity: "Cybersecurity", capabilityAutomation: "AI and automation", capabilityInfrastructure: "Infrastructure and networking", capabilityCore: "Core practice", capabilityActive: "Active exploration", capabilityFullstackDesc: "Responsive interfaces, APIs, databases, and maintainable application architecture.", capabilitySecurityDesc: "Web security, network fundamentals, vulnerability concepts, and defensive practice.", capabilityAutomationDesc: "AI-assisted workflows, local models, and experimental agent systems.", capabilityInfrastructureDesc: "Linux, Docker, network fundamentals, and server configuration.",
      networkKicker: "Domain relationships", networkTitle: "Technology Network", networkDesc: "An accessible map of related professional domains and technologies.", networkFullstack: "Full-stack", networkCybersecurity: "Cybersecurity", networkAI: "AI systems", networkInfra: "Infrastructure", networkFullstackDesc: "Frontend, backend, APIs, databases, and application architecture.", networkSecurityDesc: "Web security, network security, and defensive application practice.", networkAIDesc: "Local AI, AI agents, and workflow automation.", networkInfraDesc: "Networking, Linux, Docker, and server fundamentals.",
      skillsTitle: "Technical Toolkit", frontendTitle: "Frontend Development", frontendDesc: "Semantic, responsive interfaces and accessible implementation.",
      responsive: "Responsive Web Design", uiux: "UI/UX Implementation", backendTitle: "Backend Development",
      backendDesc: "Practical APIs and maintainable server-side foundations.", authentication: "Authentication", backendArch: "Backend Architecture",
      infraTitle: "Database & Infrastructure", infraDesc: "Data, containers, Linux environments, and version control.",
      securityTitle: "Cybersecurity", securityDesc: "Security testing concepts and defensive application practices.",
      webSecurity: "Web Application Security", networkSecurity: "Network Security", pentest: "Penetration Testing Concepts", vuln: "Vulnerability Assessment",
      aiTitle: "AI & Automation", aiDesc: "Experimental agents, local models, and reusable workflows.",
      servicesTitle: "How I Can Help", serviceOne: "Full-Stack Web Development",
      serviceOneDesc: "Responsive frontend experiences, backend API integration, and database-connected applications.",
      serviceTwo: "Website Development & Redesign", serviceTwoDesc: "Business websites, personal portfolios, landing pages, and modern UI/UX implementation.",
      serviceThree: "Cybersecurity & Security Assessment", serviceThreeDesc: "Basic web assessments, configuration reviews, vulnerability identification, and security guidance.",
      serviceFour: "Network & Infrastructure", serviceFourDesc: "Network fundamentals, Linux server environments, Docker infrastructure, and basic server configuration.",
      serviceFive: "AI Agent & Automation Systems", serviceFiveDesc: "AI-assisted workflows, agent architecture experiments, local integrations, and productivity automation.",
      serviceScope: "Scope and deliverables depend on project requirements.", discuss: "Discuss a project <span aria-hidden=\"true\">↗</span>",
      projectsTitle: "Selected Work", projectOneCat: "Crypto Airdrop Discovery Platform",
      projectOneDesc: "A technology-driven platform designed to discover, organize, and manage cryptocurrency airdrop opportunities.",
      underDevelopment: "Under development", projectTwoCat: "AI Agent & Project Intelligence",
      projectTwoDesc: "A portable Python-based project agent that analyzes structures, discovers skills, and assists AI-powered development workflows.",
      projectThreeCat: "AI Skills Management Ecosystem",
      projectThreeDesc: "A structured initiative for organizing reusable AI development skills and making them accessible to AI-assisted workflows.",
      projectFourCat: "Personal AI Assistant Concept",
      projectFourDesc: "An experimental assistant concept combining reusable skills, automation, local AI capabilities, and voice/UI experiences.",
      publicRepo: "Verified public repository", illustrativeArt: "Illustrative project artwork",
      hunterDesc: "A Windows desktop application for discovering, tracking, and analyzing cryptocurrency airdrop campaigns.",
      socDesc: "A local-first assistant for ingesting and analyzing security logs with AI, designed to keep data on-device.",
      phishingDesc: "An experimental Python project exploring email header, intent, URL, and attachment features for phishing classification.",
      assistantDesc: "A proof-of-concept voice command pipeline with local intent handling and configurable speech components.",
      viewRepository: "View GitHub repository", assistantPrototype: "The public README describes this as a proof of concept.",
      noPublicRepo: "No matching public repository or live demo has been verified.",
      localProject: "Local project / public repository not verified",
      conceptNoRepo: "Initiative or concept / no matching public repository found",
      experienceKicker: "Experience", experienceTitle: "Learning & Practice", experienceSummary: "Exposure to ISP and networking environments",
      experienceDesc: "Internet service provider and networking environment exposure.",
      experienceDisclaimer: "Approximate duration was reported; a job title and exact dates were not provided.",
      trainingTitle: "Selected Training & Learning", viewExperience: "View experience details", viewTraining: "View training details",
      noteLabel: "Context", experienceNote: "Course participation is presented as learning and training, not as industry certification.",
      educationTitle: "Academic Background", degree: "Bachelor of Science in Computer Science and Engineering", science: "Science", viewEducation: "View education details",
      whyKicker: "Why Me", whyTitle: "Why Work With Me?", valueOne: "Security-conscious",
      valueOneDesc: "I consider security during implementation, without overstating guarantees.",
      valueTwo: "Practical problem-solving", valueTwoDesc: "I focus on useful solutions shaped around real project requirements.",
      valueThree: "Modern technologies", valueThreeDesc: "I combine current web, infrastructure, and AI concepts thoughtfully.",
      valueFour: "Continuous learning", valueFourDesc: "I keep experimenting and improving my technical understanding.",
      valueFive: "Clear communication", valueFiveDesc: "I aim for transparent conversations and maintainable project decisions.",
      valueSix: "User-focused", valueSixDesc: "I pay attention to usability, readability, responsiveness, and experience.",
      viewBenefit: "View benefit", contactTitle: "Have a Project in Mind?", contactLead: "Let's discuss what you want to build.",
      nameLabel: "Name", emailLabel: "Email", subjectLabel: "Subject", messageLabel: "Message",
      projectTypeLabel: "Project Type", projectTypePlaceholder: "Select project type",
      projectTypeWeb: "Website Development", projectTypeFrontend: "Frontend Development", projectTypeBackend: "Backend Development",
      projectTypeCybersec: "Cybersecurity Consultation", projectTypeSecAssess: "Security Assessment", projectTypeAiAgent: "AI Agent Development",
      projectTypeAutomation: "Automation", projectTypeCollab: "Collaboration", projectTypeOther: "Other",
      sendMessage: "Prepare Message", sendViaEmail: "Send via Email", emailConnectLabel: "Email me",
      formNotice: "This form opens a prepared message in your email app. You can also send your message through WhatsApp.",
      emailOpened: "Your email app should open with the message prepared. Review and send it from your email app.",
      whatsappNotice: "Clicking \"Send via WhatsApp\" opens WhatsApp with a pre-filled message. You must review and press Send in WhatsApp.",
      whatsappChat: "Chat on WhatsApp", whatsappChatLabel: "Chat on WhatsApp",
      whatsappSend: "Send via WhatsApp", whatsappSendLabel: "Send via WhatsApp",
      whatsappFloatLabel: "Contact on WhatsApp",
      whatsappGreeting: "Hello Hasib,",
      copyMessageLabel: "Prepared message for manual copying",
      copyMessage: "Copy message",
      footerDescription: "Moving forward through Technology, Creativity, and Continuous Learning.",
      footerNavigate: "Navigate", footerConnect: "Connect", copyright: "Md. Hasib Islam. All rights reserved.",
      footerDesigned: "Designed & Developed with Passion", themeLabel: "Theme", themeAuto: "Automatic",
      themeDark: "Dark", themeLight: "Light", motionLabel: "Motion", motionSystem: "System default",
      motionFull: "Full motion", motionReduced: "Reduced motion", scrollExplore: "Scroll to explore",
      readMore: "Read more", viewSkills: "View skills", viewService: "View service details", viewDetails: "View details",
      hideDetails: "Hide details", errorRequired: "Please complete this field.", errorEmail: "Enter a valid email address.",
      errorName: "Name must contain at least 2 characters.", errorSubject: "Subject must contain at least 3 characters.",
      errorMessage: "Message must contain at least 10 characters.",
      messageCopied: "Message copied. Paste it into your preferred email or messaging service.",
      messageCopyFailed: "Automatic copy failed. Select and copy the text below manually.",
      menuOpen: "Open menu", menuClose: "Close menu", settingsLabel: "Display settings",
      skipContent: "Skip to content", navigationLabel: "Primary navigation", languageLabel: "Language",
      visualLabel: "HASIB profile graphic", backToTop: "Back to top", progressLabel: "Page reading progress",
      rolesLabel: "Full-Stack Developer, Cybersecurity Specialist, AI Systems Builder",
      whatsappHint: "Opens WhatsApp with a pre-filled message. You review and send.",
      newsTitle: "Project & Tech Updates", newsLoading: "Loading updates…", newsError: "Failed to load updates.", newsEmpty: "No updates available.", newsUnverified: "Unverified", newsUnverifiedLabel: "This update has not been independently verified"
    }
  };

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const root = document.documentElement;
  const mediaDark = window.matchMedia("(prefers-color-scheme: dark)");
  const mediaReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function currentLanguage() {
    return root.lang === "en" ? "en" : "bn";
  }

  function syncDisclosure(details) {
    const summary = $("summary", details);
    if (!summary) return;
    summary.setAttribute("aria-expanded", String(details.open));
    const label = $("[data-i18n]", summary);
    if (!label) return;
    const key = details.open ? "hideDetails" : label.dataset.i18n;
    label.textContent = translations[currentLanguage()][key] || label.textContent;
  }

  function applyLanguage(language) {
    const dictionary = translations[language] || translations.bn;
    $$("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      if (!dictionary[key]) return;
      element.innerHTML = key === "discuss" ? dictionary[key] : "";
      if (key !== "discuss") element.textContent = dictionary[key];
    });
    root.lang = language;
    $$("[data-lang]").forEach(button => {
      const selected = button.dataset.lang === language;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    $$("[data-aria-i18n]").forEach(element => {
      const key = element.dataset.ariaI18n;
      if (dictionary[key]) element.setAttribute("aria-label", dictionary[key]);
    });
    $(".role-line").setAttribute("aria-label", dictionary.rolesLabel);
    $("#scroll-progress").setAttribute("aria-label", dictionary.progressLabel);
    $(".menu-toggle").setAttribute("aria-label", navLinksIsOpen() ? dictionary.menuClose : dictionary.menuOpen);
    $(".settings-toggle").setAttribute("aria-label", dictionary.settingsLabel);
    $$("details.disclosure").forEach(syncDisclosure);
    document.dispatchEvent(new Event("hasib-language-change"));
    localStorage.setItem("hasib-language", language);
  }

  const savedLanguage = localStorage.getItem("hasib-language");
  $$("[data-lang]").forEach(button => button.addEventListener("click", () => applyLanguage(button.dataset.lang)));

  const themeSelect = $("#theme-mode");
  const legacyTheme = localStorage.getItem("hasib-theme");
  const storedThemeMode = localStorage.getItem("hasib-theme-mode");
  let themeMode = ["auto", "dark", "light"].includes(storedThemeMode)
    ? storedThemeMode
    : (["dark", "light"].includes(legacyTheme) ? legacyTheme : "auto");
  themeSelect.value = themeMode;

  function resolveTheme() {
    return themeMode === "auto" ? (mediaDark.matches ? "dark" : "light") : themeMode;
  }

  const accentPalettes = {
    dark: [
      { accent: "#D8BD8B", accent2: "#38E1FF", glow: "#D8BD8B", accentMuted: "rgba(216, 189, 139, 0.15)" },
      { accent: "#96A9C2", accent2: "#3CF5B0", glow: "#96A9C2", accentMuted: "rgba(150, 169, 194, 0.15)" },
      { accent: "#9BB8AA", accent2: "#FFB454", glow: "#9BB8AA", accentMuted: "rgba(155, 184, 170, 0.15)" }
    ],
    light: [
      { accent: "#886A31", accent2: "#0A7FA0", glow: "#886A31", accentMuted: "rgba(136, 106, 49, 0.12)" },
      { accent: "#526C90", accent2: "#12805A", glow: "#526C90", accentMuted: "rgba(82, 108, 144, 0.12)" },
      { accent: "#526D5D", accent2: "#B26A00", glow: "#526D5D", accentMuted: "rgba(82, 109, 93, 0.12)" }
    ]
  };
  let accentIndex = 0;
  function applyAccent() {
    const palette = accentPalettes[root.dataset.theme] || accentPalettes.dark;
    const colors = palette[accentIndex];
    root.style.setProperty("--color-accent", colors.accent);
    root.style.setProperty("--color-accent-2", colors.accent2);
    root.style.setProperty("--color-glow", colors.glow);
    root.style.setProperty("--color-accent-muted", colors.accentMuted);
  }

  const canvasColors = {
    netCyan: "#38E1FF",
    netGreen: "#3CF5B0",
    netLink: "rgba(255, 255, 255, 0.22)",
    accent: "#D8BD8B",
    accent2: "#38E1FF"
  };

  function applyTheme() {
    const resolved = resolveTheme();
    root.dataset.theme = resolved;
    root.style.removeProperty("--color-accent");
    root.style.removeProperty("--color-accent-2");
    root.style.removeProperty("--color-glow");
    root.style.removeProperty("--color-accent-muted");
    const themeColor = $('meta[name="theme-color"]');
    if (themeColor) themeColor.content = resolved === "dark" ? "#101114" : "#f5f1e8";
    localStorage.setItem("hasib-theme-mode", themeMode);
    localStorage.setItem("hasib-theme", resolved);
    applyAccent();
    refreshCanvasColors();
    generateBgColumns();
  }

  themeSelect.addEventListener("change", () => {
    themeMode = themeSelect.value;
    applyTheme();
  });
  const onSystemThemeChange = () => {
    if (themeMode === "auto") applyTheme();
  };
  if (mediaDark.addEventListener) mediaDark.addEventListener("change", onSystemThemeChange);
  else mediaDark.addListener(onSystemThemeChange);

  const motionSelect = $("#motion-mode");
  const storedMotion = localStorage.getItem("hasib-motion-mode");
  let motionMode = ["system", "full", "reduced"].includes(storedMotion) ? storedMotion : "system";
  motionSelect.value = motionMode;

  function motionIsReduced() {
    return motionMode === "reduced" || (motionMode === "system" && mediaReduce.matches);
  }

  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const cores = navigator.hardwareConcurrency || 4;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  const settingsButton = $("#settings-toggle");
  const settingsPanel = $("#display-settings");
  settingsButton.addEventListener("click", () => {
    const isOpen = settingsButton.getAttribute("aria-expanded") !== "true";
    settingsButton.setAttribute("aria-expanded", String(isOpen));
    settingsPanel.hidden = !isOpen;
    if (isOpen) $("select", settingsPanel).focus();
  });
  document.addEventListener("click", event => {
    if (!settingsPanel.hidden && !settingsPanel.contains(event.target) && !settingsButton.contains(event.target)) {
      settingsPanel.hidden = true;
      settingsButton.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !settingsPanel.hidden) {
      settingsPanel.hidden = true;
      settingsButton.setAttribute("aria-expanded", "false");
      settingsButton.focus();
    }
  });

  const navLinks = $("#nav-links");
  const menuToggle = $(".menu-toggle");
  function navLinksIsOpen() {
    return navLinks.classList.contains("open");
  }
  function setMenuOpen(open) {
    navLinks.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? translations[currentLanguage()].menuClose : translations[currentLanguage()].menuOpen);
    document.body.classList.toggle("menu-open", open);
  }
  menuToggle.addEventListener("click", () => setMenuOpen(!navLinksIsOpen()));
  $$(".nav-links a").forEach(link => link.addEventListener("click", () => setMenuOpen(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navLinksIsOpen()) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  $$("details.disclosure").forEach(details => {
    syncDisclosure(details);
    details.addEventListener("toggle", () => syncDisclosure(details));
  });

  const header = $(".site-header");
  const progress = $("#scroll-progress");
  const backToTop = $(".back-to-top");
  const backToTopProgress = $(".back-to-top-progress");
  const bgGrid = $(".bg-stack__grid");
  let scrollFrame = 0;
  function updateScrollUI() {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      header.classList.toggle("scrolled", window.scrollY > 10);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const percentage = total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0;
      $(".scroll-progress span").style.width = `${percentage}%`;
      progress.setAttribute("aria-valuenow", String(percentage));
      // Update grid parallax
      if (bgGrid) {
        const scrollY = Math.round(window.scrollY * 0.3);
        bgGrid.style.setProperty("--scroll-y", `${scrollY}px`);
      }
      // Update back-to-top progress ring
      if (backToTopProgress) {
        const circumference = 2 * Math.PI * 18; // 113.1
        const offset = circumference - (percentage / 100) * circumference;
        backToTopProgress.style.strokeDashoffset = offset;
        backToTop.setAttribute("aria-valuenow", String(percentage));
      }
      // Show/hide back-to-top
      if (backToTop) {
        backToTop.style.opacity = window.scrollY > 300 ? "1" : "0";
        backToTop.style.pointerEvents = window.scrollY > 300 ? "auto" : "none";
      }
    });
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();
  root.classList.add("js");

  const sections = $$("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          $$(".nav-link").forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55%", threshold: 0 });
    sections.forEach(section => sectionObserver.observe(section));

    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    $$(".reveal, .reveal-fade, .reveal-slide-up").forEach(element => revealObserver.observe(element));

    const staggerObserver = new IntersectionObserver(entries => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), index * 80);
          staggerObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    $$(".stagger-children > *").forEach(element => staggerObserver.observe(element));
  } else {
    $$(".reveal, .reveal-fade, .reveal-slide-up").forEach(element => element.classList.add("visible"));
    $$(".stagger-children > *").forEach(element => element.classList.add("visible"));
  }

  const roles = ["FULL-STACK DEVELOPER", "CYBERSECURITY SPECIALIST", "AI SYSTEMS BUILDER"];
  let roleIndex = 0;
  let roleTimer = 0;
  const scrambleChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  function scrambleText(element, targetText, duration = 800) {
    if (motionIsReduced()) {
      element.textContent = targetText;
      return Promise.resolve();
    }
    return new Promise(resolve => {
      const startText = element.textContent;
      const maxLen = Math.max(startText.length, targetText.length);
      let startTime = null;
      function animate(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min(1, (timestamp - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        let display = "";
        for (let i = 0; i < maxLen; i++) {
          if (progress < i / maxLen) {
            display += scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
          } else if (i < targetText.length) {
            display += targetText[i];
          }
        }
        element.textContent = display;
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          element.textContent = targetText;
          resolve();
        }
      }
      requestAnimationFrame(animate);
    });
  }
  function updateRoleCycle() {
    if (roleTimer) window.clearInterval(roleTimer);
    if (motionIsReduced()) return;
    roleTimer = window.setInterval(async () => {
      if (document.visibilityState !== "visible") return;
      roleIndex = (roleIndex + 1) % roles.length;
      await scrambleText($(".typed-role"), roles[roleIndex]);
    }, 4000);
  }

  // HUD Metrics Count-Up
  const profileMetrics = [
    // OWNER: Set confirmed:true and real values when available
    { key: "years", value: 3, labelKey: "heroHudYears", confirmed: false },
    { key: "projects", value: 12, labelKey: "heroHudProjects", confirmed: false },
    { key: "clients", value: 8, labelKey: "heroHudClients", confirmed: false },
    { key: "uptime", value: 99.9, labelKey: "heroHudUptime", confirmed: false, isPercent: true }
  ];
  function initHUDMetrics() {
    const confirmedMetrics = profileMetrics.filter(m => m.confirmed);
    if (confirmedMetrics.length === 0) return; // Hidden until owner sets real values
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          confirmedMetrics.forEach((metric, i) => {
            const element = $(`.hud-value[data-metric="${metric.key}"]`);
            if (element) animateCountUp(element, metric.value, metric.isPercent);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    const hud = $(".hud-metrics");
    if (hud) observer.observe(hud);
  }
  function animateCountUp(element, target, isPercent = false) {
    if (motionIsReduced()) {
      element.textContent = target + (isPercent ? "%" : "");
      return;
    }
    const duration = 1500;
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      element.textContent = current + (isPercent ? "%" : "");
      if (progress < 1) requestAnimationFrame(tick);
      else element.textContent = target + (isPercent ? "%" : "");
    }
    requestAnimationFrame(tick);
  }

  // Phase 3: Focus Radar (data-driven)
  // Qualitative focus map: equal radii avoid presenting unsupported proficiency ratings.
  const radarValues = { 0: 84, 1: 84, 2: 84 };
  const RADAR_CENTER = 200;
  const RADAR_MAX_RADIUS = 150;
  // Axis unit vectors for 3 axes: top, bottom-right, bottom-left.
  const RADAR_AXES = [
    { x: 0, y: -1 },
    { x: Math.sin((2 * Math.PI) / 3), y: -Math.cos((2 * Math.PI) / 3) },
    { x: -Math.sin((2 * Math.PI) / 3), y: -Math.cos((2 * Math.PI) / 3) }
  ];
  let activeVertex = null;
  let radarFrame = 0;
  let polygonPointsCache = [0, 0, 0];

  function radarPointForAxis(index, value) {
    const axis = RADAR_AXES[index];
    const radius = (Math.max(0, Math.min(100, value)) / 100) * RADAR_MAX_RADIUS;
    return {
      x: RADAR_CENTER + axis.x * radius,
      y: RADAR_CENTER + axis.y * radius
    };
  }

  function radarPolygonPoints(values) {
    return RADAR_AXES.map((_, i) => {
      const p = radarPointForAxis(i, values[i]);
      return p.x.toFixed(1) + "," + p.y.toFixed(1);
    }).join(" ");
  }

  function animateRadarPolygon(targetValues, polygon) {
    cancelAnimationFrame(radarFrame);
    const start = RADAR_AXES.map((_, i) => {
      const current = polygonPointsCache[i];
      return current;
    });
    const reduced = motionIsReduced();
    if (reduced) {
      polygonPointsCache = targetValues.slice();
      polygon.setAttribute("points", radarPolygonPoints(polygonPointsCache));
      return;
    }
    const duration = 900;
    let startTime = null;
    function step(ts) {
      if (startTime === null) startTime = ts;
      const t = Math.min(1, (ts - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      polygonPointsCache = targetValues.map((v, i) => start[i] + (v - start[i]) * eased);
      polygon.setAttribute("points", radarPolygonPoints(polygonPointsCache));
      if (t < 1) radarFrame = requestAnimationFrame(step);
    }
    radarFrame = requestAnimationFrame(step);
  }

  function initFocusRadar() {
    const polygon = $(".radar-polygon");
    const vertices = $$(".radar-vertex-btn");
    const detailCards = $$(".radar-detail-card");
    const tabs = $$(".radar-tabs button");
    const tabPanels = $$(".radar-tab-panels > [role='tabpanel']");
    if (!polygon) return;

    // Animate polygon from center to data-driven shape on reveal.
    const radarObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          polygon.classList.add("visible");
          animateRadarPolygon([radarValues[0], radarValues[1], radarValues[2]], polygon);
          radarObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    const radarContainer = $(".radar-container");
    if (radarContainer) radarObserver.observe(radarContainer);
    else animateRadarPolygon([radarValues[0], radarValues[1], radarValues[2]], polygon);

    function setActiveVertex(index) {
      if (activeVertex === index) return;
      activeVertex = index;
      vertices.forEach((v, i) => {
        const pressed = i === index;
        v.setAttribute("aria-pressed", String(pressed));
        v.classList.toggle("active", pressed);
      });
      detailCards.forEach((card, i) => {
        card.hidden = i !== index;
      });
      tabs.forEach((tab, i) => {
        tab.setAttribute("aria-selected", String(i === index));
      });
      tabPanels.forEach((panel, i) => {
        panel.hidden = i !== index;
      });
    }

    vertices.forEach((vertex, i) => {
      vertex.addEventListener("click", () => setActiveVertex(i));
      // Native buttons handle Enter/Space automatically.
      vertex.addEventListener("keydown", e => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          const next = (i + 1) % vertices.length;
          setActiveVertex(next);
          vertices[next].focus();
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          const prev = (i - 1 + vertices.length) % vertices.length;
          setActiveVertex(prev);
          vertices[prev].focus();
        }
      });
    });

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => setActiveVertex(i));
    });

    document.addEventListener("hasib-language-change", () => {
      // Labels are updated via data-i18n; geometry is language-independent.
    });
  }

  function initInteractiveVisuals() {
    const capabilityChart = $(".capability-chart");
    if (capabilityChart) {
      const rows = $$(".capability-row", capabilityChart);
      const detail = $(".capability-detail", capabilityChart);
      const detailText = {
        fullstack: ["capabilityFullstack", "capabilityFullstackDesc"],
        security: ["capabilitySecurity", "capabilitySecurityDesc"],
        automation: ["capabilityAutomation", "capabilityAutomationDesc"],
        infrastructure: ["capabilityInfrastructure", "capabilityInfrastructureDesc"]
      };
      function selectCapability(row) {
        rows.forEach(item => item.classList.toggle("is-selected", item === row));
        const text = detailText[row.dataset.capability];
        if (text) {
          const strong = $("strong", detail);
          const span = $("span", detail);
          strong.dataset.i18n = text[0];
          span.dataset.i18n = text[1];
          strong.textContent = translations[currentLanguage()][text[0]];
          span.textContent = translations[currentLanguage()][text[1]];
        }
      }
      rows.forEach(row => row.addEventListener("click", () => selectCapability(row)));
      const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          capabilityChart.classList.add("is-visible");
          observer.unobserve(capabilityChart);
        }
      }, { threshold: 0.2 });
      observer.observe(capabilityChart);
    }

    const networkPanel = $(".network-panel");
    if (networkPanel) {
      const nodes = $$(".network-node", networkPanel);
      const detail = $(".network-detail", networkPanel);
      const detailText = {
        fullstack: ["networkFullstack", "networkFullstackDesc"],
        security: ["networkCybersecurity", "networkSecurityDesc"],
        ai: ["networkAI", "networkAIDesc"],
        infrastructure: ["networkInfra", "networkInfraDesc"]
      };
      function selectNetwork(node) {
        nodes.forEach(item => item.classList.toggle("is-selected", item === node));
        const text = detailText[node.dataset.network];
        if (text) {
          const strong = $("strong", detail);
          const span = $("span", detail);
          strong.dataset.i18n = text[0];
          span.dataset.i18n = text[1];
          strong.textContent = translations[currentLanguage()][text[0]];
          span.textContent = translations[currentLanguage()][text[1]];
        }
      }
      nodes.forEach(node => node.addEventListener("click", () => selectNetwork(node)));
    }
  }

  const canvas = $("#ambient-canvas");
  const context = canvas.getContext("2d", { alpha: true });
  let nodes = [];
  let packets = [];
  let rings = [];
  let ringTimer = 0;
  let lastRingTime = 0;
  let canvasFrame = 0;
  let canvasWidth = 0;
  let canvasHeight = 0;
  let lastCanvasFrame = 0;
  const pointer = { x: -1000, y: -1000, active: false };

  function setDeviceProfile() {
    const width = window.innerWidth;
    const isMobile = width <= 700 || window.matchMedia("(hover: none)").matches;
    const isTablet = !isMobile && width <= 1100;
    const lowPower = saveData || cores <= 4 || window.devicePixelRatio > 2.5;
    document.body.classList.toggle("device-mobile", isMobile);
    document.body.classList.toggle("device-tablet", isTablet);
    document.body.classList.toggle("device-low-power", lowPower);
    return { isMobile, isTablet, lowPower };
  }

  function resizeCanvas() {
    const profile = setDeviceProfile();
    const ratio = Math.min(window.devicePixelRatio || 1, profile.isMobile ? 1.25 : 1.6);
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    canvas.width = Math.round(canvasWidth * ratio);
    canvas.height = Math.round(canvasHeight * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = profile.isMobile ? 14 : (profile.isTablet ? 30 : (profile.lowPower ? 36 : 70));
    nodes = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      radius: Math.random() * 1.5 + 0.8,
      glow: 0,
      links: []
    }));
    // Build links based on proximity
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        if (dx * dx + dy * dy < 120 * 120) {
          nodes[i].links.push(nodes[j].id);
          nodes[j].links.push(nodes[i].id);
        }
      }
    }
    packets = [];
    rings = [];
    ringTimer = 0;
    lastRingTime = performance.now();
    generateBgColumns();
  }

  function generateBgColumns() {
    const columnsContainer = $("#bg-columns");
    if (!columnsContainer) return;
    const profile = setDeviceProfile();
    if (profile.isMobile || profile.lowPower || motionIsReduced()) {
      columnsContainer.innerHTML = "";
      return;
    }
    const chars = "0123456789ABCDEF";
    const rows = 40;
    let leftHtml = "";
    let rightHtml = "";
    for (let i = 0; i < rows; i += 1) {
      let line = "";
      for (let j = 0; j < 8; j += 1) {
        line += chars[Math.floor(Math.random() * chars.length)];
      }
      leftHtml += `<div>${line}</div>`;
      let rightLine = "";
      for (let j = 0; j < 8; j += 1) {
        rightLine += chars[Math.floor(Math.random() * chars.length)];
      }
      rightHtml += `<div>${rightLine}</div>`;
    }
    columnsContainer.innerHTML = `
      <div class="bg-stack__column" aria-hidden="true">${leftHtml}</div>
      <div class="bg-stack__column bg-stack__column--right" aria-hidden="true">${rightHtml}</div>
    `;
  }

  function drawParticles(timestamp) {
    if (timestamp - lastCanvasFrame < 32) {
      canvasFrame = requestAnimationFrame(drawParticles);
      return;
    }
    lastCanvasFrame = timestamp;
    context.clearRect(0, 0, canvasWidth, canvasHeight);

    const reduced = motionIsReduced();
    const profile = { isMobile: document.body.classList.contains("device-mobile"), isTablet: document.body.classList.contains("device-tablet"), lowPower: document.body.classList.contains("device-low-power") };

    // Update node positions
    if (!reduced) {
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        node.vx *= 0.998;
        node.vy *= 0.998;
        if (node.x < -5 || node.x > canvasWidth + 5) node.vx *= -1;
        if (node.y < -5 || node.y > canvasHeight + 5) node.vy *= -1;
        // Keep nodes within bounds
        node.x = Math.max(0, Math.min(canvasWidth, node.x));
        node.y = Math.max(0, Math.min(canvasHeight, node.y));
      }
      // Rebuild links based on new positions
      for (const node of nodes) node.links = [];
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          if (dx * dx + dy * dy < 120 * 120) {
            nodes[i].links.push(nodes[j].id);
            nodes[j].links.push(nodes[i].id);
          }
        }
      }
    }

    // Parse netLink for alpha calculation
    const netLinkColor = canvasColors.netLink;
    const netLinkRgb = netLinkColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    const netLinkBase = netLinkRgb ? `rgb(${netLinkRgb[1]}, ${netLinkRgb[2]}, ${netLinkRgb[3]})` : "rgb(255, 255, 255)";

    // Draw links first
    context.strokeStyle = netLinkBase;
    for (let i = 0; i < nodes.length; i += 1) {
      const nodeA = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const nodeB = nodes[j];
        const dx = nodeA.x - nodeB.x;
        const dy = nodeA.y - nodeB.y;
        const distSq = dx * dx + dy * dy;
        const maxDist = 120 * 120;
        if (distSq < maxDist) {
          const alpha = (1 - distSq / maxDist) * 0.4;
          context.globalAlpha = alpha;
          context.beginPath();
          context.moveTo(nodeA.x, nodeA.y);
          context.lineTo(nodeB.x, nodeB.y);
          context.stroke();
        }
      }
    }
    context.globalAlpha = 1;

    // Draw nodes
    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      let glowIntensity = node.glow || 0;
      if (glowIntensity > 0) {
        node.glow = Math.max(0, glowIntensity - 0.02);
      }

      // Cursor proximity brightening
      if (pointer.active && finePointer && !reduced) {
        const dx = pointer.x - node.x;
        const dy = pointer.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 160) {
          glowIntensity = Math.max(glowIntensity, 1 - dist / 160);
        }
      }

      const baseColor = glowIntensity > 0.5 ? canvasColors.accent : (i % 3 === 0 ? canvasColors.netCyan : (i % 3 === 1 ? canvasColors.netGreen : canvasColors.accent2));
      context.fillStyle = baseColor;
      context.beginPath();
      context.arc(node.x, node.y, node.radius + glowIntensity * 2, 0, Math.PI * 2);
      context.fill();

      if (glowIntensity > 0) {
        context.shadowColor = canvasColors.accent;
        context.shadowBlur = 10 + glowIntensity * 20;
        context.beginPath();
        context.arc(node.x, node.y, node.radius + glowIntensity * 3, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0;
      }
    }

    // Draw packets
    if (!reduced) {
      for (let i = packets.length - 1; i >= 0; i -= 1) {
        const pkt = packets[i];
        pkt.progress += pkt.speed;
        if (pkt.progress >= 1) {
          packets.splice(i, 1);
          // Trigger glow on target node
          const targetNode = nodes.find(n => n.id === pkt.targetId);
          if (targetNode) targetNode.glow = 1;
          continue;
        }
        const sx = pkt.startX + (pkt.endX - pkt.startX) * easeOutCubic(pkt.progress);
        const sy = pkt.startY + (pkt.endY - pkt.startY) * easeOutCubic(pkt.progress);
        context.fillStyle = canvasColors.accent2;
        context.beginPath();
        context.arc(sx, sy, 2.5, 0, Math.PI * 2);
        context.fill();
        context.shadowColor = canvasColors.accent2;
        context.shadowBlur = 8;
        context.beginPath();
        context.arc(sx, sy, 2.5, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0;
      }
    }

    // Shield ring pulses
    if (!reduced) {
      for (let i = rings.length - 1; i >= 0; i -= 1) {
        const ring = rings[i];
        ring.radius += ring.speed;
        ring.opacity = Math.max(0, 1 - ring.radius / ring.maxRadius);
        if (ring.opacity <= 0) {
          rings.splice(i, 1);
          continue;
        }
        context.strokeStyle = canvasColors.accent;
        context.globalAlpha = ring.opacity * 0.6;
        context.lineWidth = 2;
        context.beginPath();
        context.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        context.stroke();
        context.globalAlpha = 1;
        context.lineWidth = 1;

        // Check for node interactions
        for (const node of nodes) {
          const dx = node.x - ring.x;
          const dy = node.y - ring.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < ring.radius + 10 && dist > ring.radius - ring.speed - 10) {
            node.glow = 1;
            // Spawn packet
            if (Math.random() < 0.3 && node.links && node.links.length > 0) {
              const targetId = node.links[Math.floor(Math.random() * node.links.length)];
              const targetNode = nodes.find(n => n.id === targetId);
              if (targetNode) {
                packets.push({
                  startX: node.x,
                  startY: node.y,
                  endX: targetNode.x,
                  endY: targetNode.y,
                  targetId: targetNode.id,
                  progress: 0,
                  speed: 0.02 + Math.random() * 0.02
                });
              }
            }
          }
        }
      }
    }

    // Spawn new ring every ~6 seconds
    if (!reduced) {
      ringTimer += timestamp - lastRingTime;
      lastRingTime = timestamp;
      if (ringTimer > 6000 && nodes.length > 0) {
        ringTimer = 0;
        const emitter = nodes[Math.floor(Math.random() * nodes.length)];
        rings.push({
          x: emitter.x,
          y: emitter.y,
          radius: 0,
          maxRadius: 300,
          speed: 1.5,
          opacity: 1
        });
      }
    }

    canvasFrame = requestAnimationFrame(drawParticles);
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function stopCanvas() {
    if (canvasFrame) cancelAnimationFrame(canvasFrame);
    canvasFrame = 0;
    if (!context) return;
    context.clearRect(0, 0, canvasWidth, canvasHeight);
  }

  function startCanvas() {
    stopCanvas();
    if (!context || motionIsReduced() || document.visibilityState !== "visible") return;
    resizeCanvas();
    refreshCanvasColors();
    canvasFrame = requestAnimationFrame(drawParticles);
  }

  function refreshCanvasColors() {
    const style = getComputedStyle(root);
    canvasColors.netCyan = style.getPropertyValue("--net-cyan").trim();
    canvasColors.netGreen = style.getPropertyValue("--net-green").trim();
    canvasColors.netLink = style.getPropertyValue("--net-link").trim();
    canvasColors.accent = style.getPropertyValue("--color-accent").trim();
    canvasColors.accent2 = style.getPropertyValue("--color-accent-2").trim();
  }

  let accentTimer = 0;
  function updateMotionPreferences() {
    const reduced = motionIsReduced();
    root.classList.toggle("motion-reduced", reduced);
    root.classList.toggle("motion-full", motionMode === "full");
    localStorage.setItem("hasib-motion-mode", motionMode);
    updateRoleCycle();
    if (accentTimer) window.clearInterval(accentTimer);
    accentTimer = 0;
    if (!reduced) {
      accentTimer = window.setInterval(() => {
        if (document.visibilityState !== "visible") return;
        accentIndex = (accentIndex + 1) % 3;
        applyAccent();
      }, 42000);
      startCanvas();
    } else {
      stopCanvas();
      accentIndex = 0;
      applyAccent();
    }
    generateBgColumns();
  }

  motionSelect.addEventListener("change", () => {
    motionMode = motionSelect.value;
    updateMotionPreferences();
  });
  const onReducedMotionChange = () => {
    if (motionMode === "system") updateMotionPreferences();
  };
  if (mediaReduce.addEventListener) mediaReduce.addEventListener("change", onReducedMotionChange);
  else mediaReduce.addListener(onReducedMotionChange);
  updateMotionPreferences();

  if (finePointer) {
    const cursorGlow = $("#cursor-glow");
    window.addEventListener("pointermove", event => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      if (cursorGlow) {
        cursorGlow.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
      }
    }, { passive: true });
    window.addEventListener("pointerleave", () => { pointer.active = false; }, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => {
      if (cursorGlow) cursorGlow.style.opacity = "0";
    });
    document.documentElement.addEventListener("mouseenter", () => {
      if (cursorGlow) cursorGlow.style.opacity = "0.12";
    });
  }
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      startCanvas();
      generateBgColumns();
    }, 150);
  }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      startCanvas();
      updateRoleCycle();
    } else {
      stopCanvas();
      if (roleTimer) window.clearInterval(roleTimer);
      roleTimer = 0;
    }
  });
  window.addEventListener("pagehide", () => {
    stopCanvas();
    if (roleTimer) window.clearInterval(roleTimer);
    if (accentTimer) window.clearInterval(accentTimer);
    if (resizeTimer) window.clearTimeout(resizeTimer);
  }, { once: true });

  async function loadNewsUpdates() {
    const track = $("#news-ticker-track");
    if (!track) return;
    const dict = translations[currentLanguage()];
    try {
      const response = await fetch("data/updates.json", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const updates = await response.json();
      if (!Array.isArray(updates) || updates.length === 0) {
        track.innerHTML = `<div class="news-empty">${dict.newsEmpty}</div>`;
        return;
      }
      const validUpdates = updates.filter(u => u.id && u.category && u.title && u.url && u.source);
      if (validUpdates.length === 0) {
        track.innerHTML = `<div class="news-empty">${dict.newsEmpty}</div>`;
        return;
      }
      const items = validUpdates.map(u => {
        const a = document.createElement("a");
        a.href = u.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = "news-item";
        if (u.verified === false) a.classList.add("news-unverified");
        const cat = document.createElement("span");
        cat.className = "news-category";
        cat.textContent = u.category;
        const title = document.createElement("span");
        title.className = "news-title";
        title.textContent = u.title;
        a.append(cat, title);
        if (u.verified === false) {
          const badge = document.createElement("span");
          badge.className = "news-verification-badge";
          badge.textContent = dict.newsUnverified || "Unverified";
          badge.setAttribute("aria-label", dict.newsUnverifiedLabel || "This update has not been verified");
          a.append(badge);
        }
        if (u.date) {
          const date = document.createElement("span");
          date.className = "news-date";
          date.textContent = u.date;
          a.append(date);
        }
        return a;
      });
      track.innerHTML = "";
      items.forEach(item => track.appendChild(item));
      items.forEach(item => track.appendChild(item.cloneNode(true)));
    } catch (err) {
      console.error("Failed to load news updates:", err);
      track.innerHTML = `<div class="news-error">${dict.newsError}</div>`;
    }
  }

  document.addEventListener("hasib-language-change", () => {
    $$("input.invalid, textarea.invalid, select.invalid", form).forEach(field => {
      const error = $(".field-error", field.parentElement);
      if (error) error.textContent = fieldError(field, field.value.trim());
    });
    const notice = $("#form-notice");
    if (notice.dataset.feedback) notice.textContent = translations[currentLanguage()][notice.dataset.feedback];
    const whatsappNotice = $("#whatsapp-notice");
    if (whatsappNotice) whatsappNotice.textContent = translations[currentLanguage()].whatsappNotice;
    loadNewsUpdates();
  });

  const form = $("#contact-form");
  const whatsappSubmit = $(".whatsapp-submit");
  const copyKeys = {
    required: "errorRequired",
    email: "errorEmail",
    name: "errorName",
    subject: "errorSubject",
    message: "errorMessage",
    projectType: "errorRequired"
  };
  function fieldError(field, value) {
    if (!value) return translations[currentLanguage()][copyKeys.required];
    if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return translations[currentLanguage()][copyKeys.email];
    if (field.name === "name" && value.length < 2) return translations[currentLanguage()][copyKeys.name];
    if (field.name === "projectType" && !value) return translations[currentLanguage()][copyKeys.projectType];
    if (field.name === "subject" && value.length < 3) return translations[currentLanguage()][copyKeys.subject];
    if (field.name === "message" && value.length < 10) return translations[currentLanguage()][copyKeys.message];
    return "";
  }
  function getProjectTypeLabel(value) {
    const option = $("#project-type option[value=\"" + value + "\"]", form);
    return option ? option.textContent : value;
  }
  function generateWhatsAppMessage(data) {
    const dict = translations[currentLanguage()];
    const projectTypeLabel = getProjectTypeLabel(data.get("projectType"));
    const lines = [
      dict.whatsappGreeting,
      "",
      dict.whatsappChat + ": I would like to contact you regarding a project.",
      "",
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Project Type: " + projectTypeLabel,
      "Subject: " + data.get("subject"),
      "",
      "Message:",
      data.get("message"),
      "",
      "I found your portfolio website and would like to discuss this further."
    ];
    return lines.join("\n");
  }
  function openWhatsApp(message) {
    const encoded = encodeURIComponent(message);
    window.open(WHATSAPP_CONFIG.baseUrl + "?text=" + encoded, "_blank", "noopener,noreferrer");
  }
  function openEmail(data) {
    const projectTypeLabel = getProjectTypeLabel(data.get("projectType"));
    const subject = data.get("subject");
    const body = [
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Project Type: " + projectTypeLabel,
      "",
      "Message:",
      data.get("message")
    ].join("\n");
    const mailto = "mailto:" + EMAIL_ADDRESS
      + "?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(body);
    window.location.href = mailto;
  }
  const copyButton = $("#copy-message");
  const copyFallback = $("#copy-fallback");
  const copyTextarea = $("#copy-message-text");
  copyButton.addEventListener("click", async () => {
    let valid = true;
    const fields = $$("input, textarea, select", form);
    fields.forEach(field => {
      const error = $(".field-error", field.parentElement);
      const message = fieldError(field, field.value.trim());
      field.classList.toggle("invalid", Boolean(message));
      field.setAttribute("aria-invalid", String(Boolean(message)));
      if (error) error.textContent = message;
      if (message) valid = false;
    });
    if (!valid) {
      $('input.invalid, textarea.invalid, select.invalid', form).focus();
      return;
    }

    const message = generateWhatsAppMessage(new FormData(form));
    copyFallback.hidden = true;
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(message);
      copyTextarea.value = message;
      $("#form-notice").textContent = translations[currentLanguage()].messageCopied;
    } catch (_error) {
      copyTextarea.value = message;
      copyFallback.hidden = false;
      copyTextarea.focus();
      copyTextarea.select();
      $("#form-notice").textContent = translations[currentLanguage()].messageCopyFailed;
    }
  });
  $$("input, textarea, select", form).forEach(field => {
    field.addEventListener("input", () => {
      const error = $(".field-error", field.parentElement);
      const message = fieldError(field, field.value.trim());
      field.classList.toggle("invalid", Boolean(message));
      field.setAttribute("aria-invalid", String(Boolean(message)));
      if (error) error.textContent = message;
    });
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    let valid = true;
    const fields = $$("input, textarea, select", form);
    fields.forEach(field => {
      const error = $(".field-error", field.parentElement);
      const message = fieldError(field, field.value.trim());
      field.classList.toggle("invalid", Boolean(message));
      field.setAttribute("aria-invalid", String(Boolean(message)));
      if (error) error.textContent = message;
      if (message) valid = false;
    });
    if (!valid) {
      $('input.invalid, textarea.invalid, select.invalid', form).focus();
      return;
    }
    const data = new FormData(form);
    openEmail(data);
    $("#form-notice").dataset.feedback = "emailOpened";
    $("#form-notice").textContent = translations[currentLanguage()].emailOpened || "Your email app should open with the message prepared.";
  });
  whatsappSubmit.addEventListener("click", event => {
    event.preventDefault();
    let valid = true;
    const fields = $$("input, textarea, select", form);
    fields.forEach(field => {
      const error = $(".field-error", field.parentElement);
      const message = fieldError(field, field.value.trim());
      field.classList.toggle("invalid", Boolean(message));
      field.setAttribute("aria-invalid", String(Boolean(message)));
      if (error) error.textContent = message;
      if (message) valid = false;
    });
    if (!valid) {
      $('input.invalid, textarea.invalid, select.invalid', form).focus();
      return;
    }
    const data = new FormData(form);
    const whatsappMessage = generateWhatsAppMessage(data);
    openWhatsApp(whatsappMessage);
  });

  $(".back-to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: motionIsReduced() ? "auto" : "smooth" }));
  $("#year").textContent = new Date().getFullYear();
  loadNewsUpdates();

  // Initialization
  applyTheme();
  applyLanguage(savedLanguage === "en" ? "en" : "bn");
  initHUDMetrics();
  initFocusRadar();
  initInteractiveVisuals();
  updateMotionPreferences();

})();