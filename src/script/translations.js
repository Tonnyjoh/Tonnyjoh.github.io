// Translations object containing all text content in both languages.
// Keyed by `data-i18n` / `data-i18n-attr` values consumed in language.js.
const translations = {
  en: {
    "projects_more": "See the other projects",
    // Story chapters
    "ch_formation": "Chapter 1 · Liftoff",
    "ch_formation_text": "A degree at ISPM (2021-2024), then a Master 1 at IT University and a Master 2 MBDS at Université Côte d'Azur. In 2024, 4th place at the Cloudflight Coding Contest.",
    "ch_experiences": "Chapter 2 · The journey",
    "ch_experiences_text": "From a mobile app for an NGO, a gym-booking platform and an internship, to business platforms in production: each step taught me to deliver end to end.",
    "ch_projects": "Chapter 3 · Planets explored",
    "ch_projects_text": "From business platforms to mobile apps: what I built along the way, each with its stack and my role.",
    "ch_skills": "Chapter 4 · Onboard equipment",
    "ch_skills_text": "PHP (Laravel, Symfony), Next.js and TypeScript, and AI kept on a leash: I work with coding agents, but I review and correct, the decision stays human.",
    "ch_contact": "Chapter 5 · Next destination",
    "ch_contact_text": "A platform to launch, or documents an AI should read? Let's write the next leg together.",
    // Header & About
    "whoami": "whoami",
    "developer_title": "Full-stack PHP developer · Applied AI",
    "about_text": "I deliver business platforms and AI agents that read your documents without making anything up. Nearly 3 years of experience, 4 products shipped. Here is the journey, from my first steps to today.",
    "contact_sh": "./contact.sh",
    
    // Navigation
    "nav_about": "About",
    "nav_skills": "Skills",
    "nav_projects": "Projects",
    "nav_experience": "Experience",
    "nav_contact": "Contact",
    
    // Skills section
    "skills_cmd": "ls skills/",
    "skills_title": "Technical Skills",
    "skills_languages": "Back-end",
    "skills_frameworks": "Front-end",
    "skills_databases": "Data & infrastructure",
    "skills_tools": "Applied AI",
    
    // Projects section
    "projects_cmd": "cd projects/ && ls -l",
    "projects_title": "Projects",
    "project_type_professional": "Professional Project",
    "project_type_academic": "Academic",
    "project_type_personal": "Personal",
    "view_source": "Source code",
    "view_demo": "View demo",
    
    // Gym app project
    "gym_app_title": "Web Application for Gym Referencing in Antananarivo",
    "gym_app_desc": "Created a web application to centralize gyms in Antananarivo, allowing users to find, compare and book gyms. Complete development with Next.js for the front-end and Laravel for the back-end, connected to a MySQL database.",

    // Consulting & training platform project
    "consulting_bo_title": "B2B Training & Consulting Platform",
    "consulting_bo_desc": "Full-stack web platform for a Malagasy consulting and training company, featuring a complete backoffice for managing content, services, events, and client interactions.",
    "consulting_bo_date": "Jan – Feb 2026",

    // Tourism accommodation showcase project
    "chalet_vitrine_title": "Tourism Accommodation Website",
    "chalet_vitrine_desc": "Showcase website for a chalet and tourist accommodation, presenting rooms, services, and facilities to potential guests.",
    "chalet_vitrine_date": "December 2025",

    // Garden project
    "garden_title": "Garden - Final Year Project",
    "garden_desc": "Design of an autonomous greenhouse with real-time monitoring via a mobile application. Responsible for the complete design and implementation of the application.",
    
    // Taktak project
    "taktak_title": "Taktak",
    "taktak_desc": "Taktak is an innovative application allowing users to exchange objects easily. Whether for a trade or a temporary exchange, Taktak facilitates connection between users for simple and efficient transactions.",
    
    // BluetoothDrone project
    "drone_title": "BluetoothDrone",
    "drone_desc": "Control interface for a drone via Bluetooth. Application developed to control embedded systems remotely.",
    
    // Leven project
    "leven_title": "Leven",
    "leven_desc": "Leven is a personal spell checker project in development, using Java Swing for the user interface. Though still being perfected, Leven aims to offer word suggestions to improve the quality of your texts.",
    
    // Experience section
    "exp_cmd": "cat experience.txt",
    "exp_title": "Professional Experience",
    "exp_bv_dev": "Full-Stack Developer",
    "exp_bv_desc": "Design and delivery of business platforms (Laravel, PostgreSQL, Next.js in TypeScript) in real estate, payroll portage and software building blocks: 4 products in production. Integration of AI agents that read documents and extract verified data, validated by the user before saving.",
    "date_bv": "January 2026 - present",
    "exp_lantorian_dev": "Full-Stack Developer",
    "exp_lantorian_desc": "Stock and sales management app for a network of shops and their warehouse, on web and Android, with inter-shop transfers and sync (Laravel, React, PostgreSQL).",
    "exp_freelance_dev": "Freelance Developer",
    "exp_freelance_desc": "Freelance web development projects:",
    "exp_freelance_p1": "Tourism Accommodation Website - Dec 2025 · Next.js, React, Tailwind CSS",
    "exp_freelance_p2": "B2B Training & Consulting Platform - Jan–Feb 2026 · Next.js, Laravel, PostgreSQL, Tailwind CSS",
    "exp_etech_dev": "Full-Stack Developer - Internship",
    "exp_etech_desc": "Development of a real-time monitoring web application (security-focused) with a Symfony back-end, using Mercure for real-time server push to the front-end. Design of a reactive UX with React for a dynamic and modern interface. Implementation of bidirectional client/server communications (pub/sub, live updates without manual refresh).",
    "exp_frontend_dev": "Full-Stack Developer - CDI",
    "exp_fullstack_dev": "Full-Stack Developer - Fixed-term Contract",
    "exp_luminia_desc": "Participation in the frontend development of the company website. Implementation of reactive interfaces and UX optimization. Creation of a web app to find, compare and book gyms in Antananarivo, built with Next.js, Laravel, MySQL and OpenStreetMap.",
    "exp_haona_desc": "Contribution to a mobile app raising awareness about climate change among women in the Haute Matsiatra region. Development by platform: KaiOS (Vue.js) – team of 2 (back & front); Android (Ionic-React) – team of 4 (front).",
    "exp_competitions": "Competitions",
    "exp_place": "place",
    "exp_a_project": "A 48h project for each weekend",

    // Dates
    "date_lantorian": "October 2025 - January 2026",
    "date_freelance": "December 2025 - February 2026",
    "date_etech": "May 2025 - August 2025",
    "date_luminia": "November 2024 - October 2025",
    "date_haona": "January - April 2024",
    
    // Education dates
    "date_php_training": "May 2025",
    "date_licence": "2021 - 2024",
    "date_master1": "2025 - 2026",
    "date_master2": "2026 - present",

    // Education section
    "edu_cmd": "cat formation.txt",
    "edu_title": "Education",
    "edu_master2_title": "Master 2 in Computer Science",
    "edu_master2_desc": "Master 2 at Université Côte d'Azur (MBDS program).",
    "edu_php_title": "Advanced PHP Training",
    "edu_php_desc": "Intensive training in PHP development with the Symfony framework. Learning best practices, MVC architecture, security and performance of web applications.",
    "edu_php_skills": "Skills acquired:",
    "edu_php_skill1": "Web application development with Symfony",
    "edu_php_skill2": "RESTful API design",
    "edu_php_skill3": "Performance optimization",
    "edu_php_skill4": "Web application security",
    "edu_php_skill5": "Unit and functional testing",
    "edu_licence_title": "Bachelor in Computer Science and Telecommunications",
    "edu_licence_desc": "Complete computer science training with specialization in software development and intelligent systems. Acquisition of skills in programming, databases and artificial intelligence.",
    "edu_master1_title": "Master 1 in Computer Science",
    "edu_master1_desc": "Master 1 at IT University.",
    
    // Project Lantorian SaaS
    "saas_title": "Lantorian SaaS",
    "saas_desc": "AI-powered SaaS platform for social media content creation. Generate videos, visuals and landing pages in seconds using Next.js and AI.",
    
    // Certifications
    "cert_cmd": "ls certifications/",
    "cert_title": "Certifications",
    "view_on_accredible": "View on Accredible",
    
    // Contact form
    "contact_title": "Contact Me",
    "name_label": "Name",
    "email_label": "Email",
    "subject_label": "Subject",
    "message_label": "Message",
    "send_button": "Send",
    
    // Footer
    "footer_tagline": "Full-Stack Developer<br>Passionate about creating innovative solutions",
    "footer_copyright": "© 2025 RAJAOHARIVONY Haritody Tonny Raldo. All rights reserved.",
    
    // Modal
    "close_cert": "Close certificate",
    "loading": "Loading...",
    "loading_in_progress": "Loading in progress...",
    "loading_error": "Loading error",
    "image_unavailable": "Image unavailable"
  },
  fr: {
    "projects_more": "Voir les autres projets",
    // Story chapters
    "ch_formation": "Chapitre 1 · Le décollage",
    "ch_formation_text": "Une licence à l'ISPM (2021-2024), puis un Master 1 à l'IT University et un Master 2 MBDS à l'Université Côte d'Azur. En 2024, 4e au Cloudflight Coding Contest.",
    "ch_experiences": "Chapitre 2 · Le voyage",
    "ch_experiences_text": "D'une application mobile pour une ONG, d'une plateforme de réservation de salles de sport et d'un stage jusqu'aux plateformes métier en production : chaque étape m'a appris à livrer de bout en bout.",
    "ch_projects": "Chapitre 3 · Les planètes explorées",
    "ch_projects_text": "Des plateformes métier aux applications mobiles : ce que j'ai construit en chemin, chacun avec sa stack et mon rôle.",
    "ch_skills": "Chapitre 4 · L'équipement de bord",
    "ch_skills_text": "PHP (Laravel, Symfony), Next.js et TypeScript, et une IA cadrée : je travaille avec des agents de code, mais je relis et corrige, la décision reste humaine.",
    "ch_contact": "Chapitre 5 · Prochaine destination",
    "ch_contact_text": "Une plateforme à lancer, ou des documents qu'une IA doit lire ? Écrivons la suite ensemble.",
    // Header & About
    "whoami": "whoami",
    "developer_title": "Développeur full-stack PHP · IA appliquée",
    "about_text": "Je livre des plateformes métier et des agents IA qui lisent vos documents sans rien inventer. Près de 3 ans d'expérience, 4 produits livrés. Voici le voyage, de mes premiers pas à aujourd'hui.",
    "contact_sh": "./contact.sh",
    
    // Navigation
    "nav_about": "À propos",
    "nav_skills": "Compétences",
    "nav_projects": "Projets",
    "nav_experience": "Expérience",
    "nav_contact": "Contact",
    
    // Skills section
    "skills_cmd": "ls skills/",
    "skills_title": "Compétences Techniques",
    "skills_languages": "Back-end",
    "skills_frameworks": "Front-end",
    "skills_databases": "Données & infrastructure",
    "skills_tools": "IA appliquée",
    
    // Projects section
    "projects_cmd": "cd projects/ && ls -l",
    "projects_title": "Projets",
    "project_type_professional": "Projet Professionnel",
    "project_type_academic": "Académique",
    "project_type_personal": "Personnel",
    "view_source": "Code source",
    "view_demo": "Voir la démo",
    
    // Gym app project
    "gym_app_title": "Application Web de Référencement des Salles de Sport à Antananarivo",
    "gym_app_desc": "Création d'une application web pour centraliser les salles de sport à Antananarivo, permettant aux utilisateurs de trouver, comparer et réserver des salles de sport. Développement complet avec Next.js pour le front-end et Laravel pour le back-end, connecté à une base de données MySQL.",

    // Plateforme B2B formation et conseil
    "consulting_bo_title": "Plateforme B2B Formation & Conseil",
    "consulting_bo_desc": "Plateforme web full-stack pour une entreprise malgache de formation et de conseil, avec un backoffice complet pour la gestion du contenu, des services, des événements et des interactions clients.",
    "consulting_bo_date": "Jan – Fév 2026",

    // Site vitrine hébergement touristique
    "chalet_vitrine_title": "Site Vitrine Hébergement Touristique",
    "chalet_vitrine_desc": "Site vitrine pour un chalet et hébergement touristique, présentant les chambres, services et équipements aux clients potentiels.",
    "chalet_vitrine_date": "Décembre 2025",

    // Garden project
    "garden_title": "Garden - Projet de fin d'études",
    "garden_desc": "Conception d'une serre autonome avec suivi en temps réel via une application mobile. Responsable de la conception et réalisation complète de l'application.",
    
    // Taktak project
    "taktak_title": "Taktak",
    "taktak_desc": "Taktak est une application innovante permettant aux utilisateurs d'échanger des objets facilement. Que ce soit pour un troc ou un échange temporaire, Taktak facilite la mise en relation entre les utilisateurs pour des transactions simples et efficaces.",
    
    // BluetoothDrone project
    "drone_title": "BluetoothDrone",
    "drone_desc": "Interface de commande d'un drone via Bluetooth. Application développée pour contrôler des systèmes embarqués à distance.",
    
    // Leven project
    "leven_title": "Leven",
    "leven_desc": "Leven est un projet personnel de correcteur orthographique en développement, utilisant Java Swing pour l'interface utilisateur. Bien que toujours en cours de perfectionnement, Leven vise à offrir des suggestions de mots pour améliorer la qualité de vos textes.",
    
    // Experience section
    "exp_cmd": "cat experience.txt",
    "exp_title": "Expériences Professionnelles",
    "exp_bv_dev": "Développeur Full-Stack",
    "exp_bv_desc": "Conception et livraison de plateformes métier (Laravel, PostgreSQL, Next.js en TypeScript), dans l'immobilier, le portage salarial et la vente de briques logicielles : 4 produits en production. Intégration d'agents IA qui lisent des documents et en extraient des données vérifiées, validées par l'utilisateur avant enregistrement.",
    "date_bv": "Janvier 2026 - présent",
    "exp_lantorian_dev": "Développeur Full-Stack",
    "exp_lantorian_desc": "Application de gestion du stock et des ventes d'un réseau de boutiques et de son entrepôt, sur web et Android, avec transferts entre boutiques et synchronisation (Laravel, React, PostgreSQL).",
    "exp_freelance_dev": "Développeur Freelance",
    "exp_freelance_desc": "Développement de projets web en freelance :",
    "exp_freelance_p1": "Site Vitrine Hébergement Touristique - Déc 2025 · Next.js, React, Tailwind CSS",
    "exp_freelance_p2": "Plateforme B2B Formation & Conseil - Jan–Fév 2026 · Next.js, Laravel, PostgreSQL, Tailwind CSS",
    "exp_etech_dev": "Développeur Full-Stack - Stage",
    "exp_etech_desc": "Développement d'une application web de surveillance en temps réel (destinée à la sécurité) avec un back-end en Symfony, utilisant Mercure pour le push temps réel vers le front-end. Conception d'une UX réactive avec React pour une interface dynamique, fluide et moderne. Implémentation de communications bidirectionnelles côté client/serveur (pub/sub, actualisation live sans rafraîchissement manuel).",
    "exp_frontend_dev": "Développeur Full-Stack - CDI",
    "exp_fullstack_dev": "Développeur Full-Stack - CDD",
    "exp_luminia_desc": "Participation à la réalisation frontend du site web de l'entreprise. Implémentation d'interfaces réactives et optimisation de l'expérience utilisateur. Création d'une application web pour trouver, comparer et réserver des salles de sport à Antananarivo, développée avec Next.js, Laravel, MySQL et OpenStreetMap.",
    "exp_haona_desc": "Contribution au développement d'une application mobile de sensibilisation des femmes au changement climatique dans la région de Haute Matsiatra. Développement selon la plateforme : KaiOS (Vue.js) – équipe de 2 (back & front) ; Android (Ionic-React) – équipe de 4 (front).",
    "exp_competitions": "Compétitions",
    "exp_place": "place",
    "exp_a_project": "Un projet de 48h pour chaque weekend",

    // Dates
    "date_lantorian": "Octobre 2025 - Janvier 2026",
    "date_freelance": "Décembre 2025 - Février 2026",
    "date_etech": "Mai 2025 - Août 2025",
    "date_luminia": "Novembre 2024 - Octobre 2025",
    "date_haona": "Janvier - Avril 2024",
    
    // Dates formation
    "date_php_training": "Mai 2025",
    "date_licence": "2021 - 2024",
    "date_master1": "2025 - 2026",
    "date_master2": "2026 - en cours",

    // Education section
    "edu_cmd": "cat formation.txt",
    "edu_title": "Formations",
    "edu_master2_title": "Master 2 en Informatique",
    "edu_master2_desc": "Master 2 à l'Université Côte d'Azur (parcours MBDS).",
    "edu_php_title": "Formation PHP Avancé",
    "edu_php_desc": "Formation intensive en développement PHP avec le framework Symfony. Apprentissage des bonnes pratiques, architecture MVC, sécurité et performance des applications web.",
    "edu_php_skills": "Compétences acquises:",
    "edu_php_skill1": "Développement d'applications web avec Symfony",
    "edu_php_skill2": "Conception d'API RESTful",
    "edu_php_skill3": "Optimisation des performances",
    "edu_php_skill4": "Sécurité des applications web",
    "edu_php_skill5": "Tests unitaires et fonctionnels",
    "edu_licence_title": "Licence en Informatique et Télécommunication",
    "edu_licence_desc": "Formation complète en informatique avec spécialisation en développement logiciel et systèmes intelligents. Acquisition de compétences en programmation, bases de données et intelligence artificielle.",
    "edu_master1_title": "Master 1 en Informatique",
    "edu_master1_desc": "Master 1 à IT University.",
    
    // Project Lantorian SaaS
    "saas_title": "Lantorian SaaS",
    "saas_desc": "Plateforme SaaS de création de contenu IA pour les réseaux sociaux. Génération de vidéos, visuels et landing pages en quelques secondes avec Next.js et IA.",
    
    // Certifications
    "cert_cmd": "ls certifications/",
    "cert_title": "Certifications",
    "view_on_accredible": "Voir sur Accredible",
    
    // Contact form
    "contact_title": "Me contacter",
    "name_label": "Nom",
    "email_label": "Email",
    "subject_label": "Sujet",
    "message_label": "Message",
    "send_button": "Envoyer",
    
    // Footer
    "footer_tagline": "Développeur Full-Stack<br>Passionné par la création de solutions innovantes",
    "footer_copyright": "© 2025 RAJAOHARIVONY Haritody Tonny Raldo. Tous droits réservés.",
    
    // Modal
    "close_cert": "Fermer le certificat",
    "loading": "Chargement...",
    "loading_in_progress": "Chargement en cours...",
    "loading_error": "Erreur de chargement",
    "image_unavailable": "Image non disponible"
  }
};