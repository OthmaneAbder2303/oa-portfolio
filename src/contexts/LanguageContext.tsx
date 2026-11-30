import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react'

export type Language = 'en' | 'fr' | 'ar'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.education': 'Education',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.certifications': 'Certifications',
    'nav.awards': 'Awards',
    'nav.contact': 'Contact',

    // Hero
    'hero.greeting': 'Hi, I\'m',
    'hero.name': 'Othmane Abderrazik',
    'hero.title': 'Data Scientist',
    'hero.description': 'Data Scientist at The Adecco Group, building cloud data solutions and impactful BI experiences with a strong focus on Data Science, AI, and Full-Stack engineering.',
    'hero.specialization': 'Data Science, AI & Full-Stack Engineer',
    'hero.cta.projects': 'View Projects',
    'hero.contact': 'Get In Touch',
    'hero.viewWork': 'See My Work',
    'hero.cta.contact': 'Get In Touch',

    // About
    'about.title': 'About Me',
    'about.description': 'Data Scientist at The Adecco Group, focused on Data Science, AI, cloud data platforms, and Full-Stack development.',

    // Education
    'education.title': 'Education',
    'education.eilco.degree': 'Engineering Degree, Data Science and AI',
    'education.eilco.institution': "École d'Ingénieurs du Littoral Côte d'Opale (EILCO)",
    'education.eilco.location': 'Calais, France',
    'education.eilco.period': '2025 - Present',
    'education.eilco.description': 'Advanced computer engineering program with focus on software development, AI and embedded systems.',
    'education.eilco.note': 'Double degree program',

    'education.ensa.combined.degree': 'Preparatory + Engineering Cycle, Computer Science',
    'education.ensa.combined.period': '2021 - 2025',
    'education.ensa.combined.description': 'Integrated preparatory and engineering cycles at ENSA, covering foundational sciences and advanced computer engineering topics.',
    'education.ensa.institution': 'National School of Applied Sciences (ENSA) Marrakech',
    'education.ensa.location': 'Marrakech, Morocco',

    'education.status.current': 'Currently Enrolled',
    'education.status.completed': 'Completed',

    // Experience
    'experience.title': 'Experience',
    'experience.professional': 'Professional Experience',
    'experience.leadership': 'Leadership & Activities',
    'experience.achievements': 'Key Achievements:',
    'experience.seeDetails': 'See Details',
    'experience.noImages': 'No images available for this experience.',
    
    // Professional Experience - UCAM
    'experience.ucam.title': 'Backend Developer',
    'experience.ucam.company': 'Cadi Ayyad University - Information Systems Department (DSI)',
    'experience.ucam.location': 'Marrakech, Morocco',
    'experience.ucam.period': 'July - August 2025',
    'experience.ucam.type': 'Internship',
    'experience.ucam.description': 'Contributed to the backend development of a platform for monitoring and reporting Sustainable Development Goals (SDGs) for university institutions. Designed and implemented secure REST APIs for managing and visualizing indicators.',
    'experience.ucam.achievement1': 'Developed secure REST APIs using Django REST Framework and Django ORM',
    'experience.ucam.achievement2': 'Designed PostgreSQL database schema and implemented models for SDG indicators',
    'experience.ucam.achievement3': 'Applied web security best practices (authentication, authorization, input validation)',
    'experience.ucam.achievement4': 'Collaborated with the DSI team on architecture and code reviews',
    
    // Professional Experience - DELL
    'experience.dell.title': 'Software Engineering Intern',
    'experience.dell.company': 'DELL Technologies',
    'experience.dell.location': 'Casablanca, Morocco',
    'experience.dell.period': 'Mid Jul 2024 - Mid Aug 2024',
    'experience.dell.type': 'Internship',
    'experience.dell.description': 'Participated in a 4-week internship program focused on software engineering and digital transformation at DELL Technologies.',
    'experience.dell.achievement1': 'Collaborated with cross-functional teams',
    'experience.dell.achievement2': 'Gained insights into enterprise technology solutions',
    'experience.dell.achievement3': 'Observed digital transformation processes',
    'experience.dell.achievement4': 'Enhanced understanding of corporate workflows',
    'experience.dell.image1': 'Working at DELL Technologies office in Casablanca',
    'experience.dell.image2': 'DELL Technologies facility and workspace',
    'experience.dell.image3': 'Internship report cover page - comprehensive project documentation',

    // Professional Experience - DOFIC
    'experience.dofic.title': 'AI Applications Development Engineer',
    'experience.dofic.company': 'DOFIC',
    'experience.dofic.location': 'Paris, France',
    'experience.dofic.period': 'May 2026 - July 2026',
    'experience.dofic.type': 'Internship · Hybrid',
    'experience.dofic.description': 'Working as an AI Applications Development Engineer intern at DOFIC, contributing to the development of AI-powered applications, including cross-platform mobile features, while applying project management and prompt engineering practices.',
    'experience.dofic.achievement1': 'Developed and containerized application components using Docker',
    'experience.dofic.achievement2': 'Built cross-platform mobile features with React Native',
    'experience.dofic.achievement3': 'Managed tasks and workflows using Jira and GitLab',
    'experience.dofic.achievement4': 'Applied prompt engineering techniques to design and optimize AI-driven features',

    'experience.adecco.title': 'Data Scientist - SDM Back Office BI',
    'experience.adecco.company': 'The Adecco Group',
    'experience.adecco.location': 'Lyon, France',
    'experience.adecco.period': 'September 2026 – Present',
    'experience.adecco.type': 'Work-Study Program',
    'experience.adecco.description': 'Designing and maintaining cloud data workflows for SDM Back Office BI, combining Data Science, BI, and modern data-platform practices.',
    'experience.adecco.achievement1': 'Designing and maintaining data workflows with Microsoft Azure, Azure Databricks (Apache Spark, SQL, and automated jobs), and Microsoft Fabric.',
    'experience.adecco.achievement2': 'Conducting Exploratory Data Analysis (EDA) and building impactful data visualizations to support BI and business operations.',


    'experience.superprof.title': 'Computer Science & Mathematics Tutor',
    'experience.superprof.company': 'Superprof',
    'experience.superprof.location': 'France · Remote',
    'experience.superprof.period': 'Sep 2025 – Present',
    'experience.superprof.type': 'Freelance',
    'experience.superprof.description': 'Provide personalized one-on-one tutoring in computer science, Python programming, and advanced mathematics, helping students strengthen their problem-solving and analytical skills.',
    'experience.superprof.achievement1': 'Deliver personalized tutoring in computer science, Python, and university-level mathematics',
    'experience.superprof.achievement2': 'Explain programming concepts, variable scope, list mutations, loops, and sorting algorithms through practical examples',
    'experience.superprof.achievement3': 'Teach statistical theory, linear algebra, and matrix-based recurrence relations through structured problem-solving sessions',
    'experience.superprof.achievement4': 'Develop customized exercises and quizzes to strengthen debugging habits, coding practices, and academic confidence',

        
    // Extracurricular Activities - JLM
    'experience.jlm.title': 'Head of the Social Action Cell',
    'experience.jlm.organization': 'JLM ENSA Marrakech',
    'experience.jlm.period': 'Nov 2023 - May 2025',
    'experience.jlm.description': 'Lead the organization of social and solidarity actions, including humanitarian caravans and orphanage visits.',
    'experience.jlm.image1': 'Visit to Dar Bouidar orphanage - spreading joy and support',
    'experience.jlm.image2': 'Community outreach at Dar Tifl center',
    'experience.jlm.image3': 'Humanitarian caravan to Douar Tamatiylt village',
    
    // Extracurricular Activities - Enactus
    'experience.enactus.title': 'Member of the Sponsorship and Partnerships Cell',
    'experience.enactus.organization': 'Enactus ENSA Marrakech',
    'experience.enactus.period': 'Jan 2022 - Apr 2025',
    'experience.enactus.description': 'Contributed to sponsor search and partnership management for the club.',
    'experience.enactus.image1': 'Organizing hackathons and innovation events',
    'experience.enactus.image2': 'Partnership visit with local entrepreneurs',
    
    // Extracurricular Activities - BrainX
    'experience.brainx.title': 'Member of the Training and Projects Cell',
    'experience.brainx.organization': 'BrainX - ENSA Marrakech',
    'experience.brainx.period': 'Nov 2023 – Jun 2024',
    'experience.brainx.description': 'Conducted training sessions and practical workshops on Machine Learning.',
    'experience.brainx.image1': 'Leading machine learning workshops for students',
    'experience.brainx.image2': 'Hands-on training in AI and data science',

    // Projects
    'projects.title': 'Featured Projects',
    'projects.smartroute': 'SmartRoute - Intelligent Transport Planning',
    'projects.smartroute.description': 'A web application for optimized route planning based on traffic and weather conditions, integrating graph algorithms and machine learning models.',
    'projects.hackathon': 'Smart Bureaucracy Assistant (HackAI)',
    'projects.hackathon.description': 'Conversational assistant in Darija to simplify access to administrative information in Morocco using NLP and speech recognition.',
    'projects.chatbot': 'Moroccan Food Chatbot',
    'projects.chatbot.description': 'Intelligent chatbot for taking orders of Moroccan dishes using natural language processing to interpret intents.',
    'projects.lis': 'Laboratory Information System',
    'projects.lis.description': 'Laboratory management system with wireless communication via ESP32 and real-time data synchronization.',
    'projects.puzzle': 'AI-Powered Image Puzzle Solver',
    'projects.puzzle.description': 'Intelligent system for automatically reconstructing images from unordered fragments using computer vision techniques.',
    'projects.log.title': 'LogPulse: Hybrid Log Analytics',
    'projects.log_classification': 'LogPulse: Hybrid Intelligence Classification',
    'projects.log_classification.description': 'A multi-layered log analysis engine combining Regex patterns, BERT embeddings, and Groq-powered LLMs. Features a source-aware escalation pipeline designed for high-precision monitoring and real-time system analytics.',
    'projects.banking.title': 'E-Banking Management System',
    'projects.banking.description': 'A web-based banking platform for managing customers, accounts, and financial transactions with secure authentication.',
    'projects.airflow.title': 'Airflow Weather ETL Pipeline',
    'projects.airflow.description': 'Automated ETL pipeline orchestrated with Apache Airflow that periodically extracts weather data from the Open-Meteo API, transforms it and stores it in PostgreSQL, with a Dockerized stack including Grafana for visualization.',
    'projects.category.dataEngineering': 'Data Engineering',
    // Skills
    "skills.title": "Technical Skills",
    "skills.languages": "Programming Languages",
    "skills.frameworks_libraries": "Frameworks & Libraries",
    "skills.tools_platforms": "Tools & Platforms",
    "skills.environments": "Development Environments",


    // Certifications
    'certifications.title': 'Certifications',
    'certifications.description': 'Professional certifications demonstrating expertise in AI, machine learning, and software development',
    'certifications.subtitle': 'Professional certifications demonstrating expertise in AI, Machine Learning, and software development',
    'certifications.ml': 'Machine Learning Specialization',
    'certifications.python': 'Python for Data Science, AI & Development',
    'certifications.algorithms': 'Algorithms for Searching, Sorting, and Indexing',
    'certifications.ml.description': 'Specialization program covering deep learning, neural networks, and advanced machine learning techniques.',
    'certifications.python.description': 'Comprehensive course on Python programming for data science, AI development, and practical projects.',
    'certifications.algorithms.description': 'Course focused on algorithms, data structures, sorting, searching, and complexity analysis.',
    'certifications.skillsCovered': 'Skills Covered:',
    'certifications.credentialId': 'Credential ID',
    'certifications.viewCredential': 'View Credential',
    'certifications.learningPlatforms': 'Learning Platforms',
    'certifications.continuousLearning': 'Continuous Learning',
    'certifications.continuousLearningDesc': 'Always expanding my knowledge through new certifications and courses',
    'certifications.viewAllCredentials': 'View All Credentials',

    // Learning platforms descriptions
    'certifications.platforms.coursera': 'Online learning platform offering university-led courses and professional certificates.',
    'certifications.platforms.oracle': 'Vendor-led training and academic programs for database and cloud technologies.',
    'certifications.platforms.datacamp': 'Interactive data science and analytics courses with hands-on coding exercises.',
    'certifications.platforms.deepai': 'AI-focused courses and specializations from industry experts.',
    'certifications.platforms.google': 'Training and documentation for Google technologies and cloud services.',
    'certifications.platforms.geeksforgeeks': 'Programming tutorials and practice resources for algorithms and interviews.',

    'certifications.toeic': 'TOEIC (ETS Digital Score Report)',
    'certifications.toeic.description': 'TOEIC Digital Score Report issued by ETS Global. Validated English proficiency certificate.',

    // Anthropic MCP certification
    'certifications.mcp': 'Introduction to Model Context Protocol (MCP)',
    'certifications.mcp.description': 'Completed Introduction to the Model Context Protocol course offered by Anthropic Education. Verification available via Skilljar.',

    // Awards
    'awards.title': 'Awards & Recognition',
    'awards.description': 'Recognition for excellence in academics, competitions, and community leadership',
    'awards.participants': 'participants',
    'awards.seeDetails': 'See Details',
    'awards.moreAchievements': 'Want to see more achievements?',
    'awards.linkedinCta': 'Visit my LinkedIn profile for a complete overview of my accomplishments',
    'awards.viewLinkedin': 'View LinkedIn Profile',
    
    // Individual Awards
    'awards.hackai.title': '7th Place – HackAI 2025',
    'awards.hackai.organization': 'UM6P - 1337',
    'awards.hackai.location': 'Ben Guerir, Morocco',
    'awards.hackai.date': 'May 2025',
    'awards.hackai.description': 'Developed a conversational assistant in Darija for administrative information access in Morocco.',
    'awards.hackai.category': 'Hackathon',
    'awards.hackai.rank': '7th',
    'awards.hackai.participants': '100+',
    
    'awards.gameofcodes.title': '1st Place – Game Of Codes',
    'awards.gameofcodes.organization': 'ENSA Marrakech',
    'awards.gameofcodes.location': 'Marrakech, Morocco',
    'awards.gameofcodes.date': 'May 2024',
    'awards.gameofcodes.description': 'Won first place in competitive programming contest featuring algorithmic problem solving.',
    'awards.gameofcodes.category': 'Programming Contest',
    'awards.gameofcodes.rank': '1st',
    'awards.gameofcodes.participants': '50+',
    
    'awards.excellence.title': 'Excellence Award',
    'awards.excellence.organization': 'Banque Populaire Marrakech-Safi',
    'awards.excellence.location': 'Marrakech, Morocco',
    'awards.excellence.date': 'Dec 2021',
    'awards.excellence.description': 'Recognized for outstanding academic performance and leadership potential.',
    'awards.excellence.category': 'Academic Excellence',
    'awards.excellence.rank': 'Winner',
    'awards.excellence.participants': 'Regional',

    // Contact
    'contact.title': 'Get In Touch',
    'contact.description': 'Let\'s connect and discuss opportunities in data science, AI, and software development.',
    'contact.email': 'Email',
    'contact.location': 'Location',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
    'contact.leetcode': 'LeetCode',
    'contact.hackerrank': 'HackerRank',

    'hero.role.student': 'Data Scientist',
    'hero.role.developer': 'Data Science & AI Specialist',
    'hero.role.enthusiast': 'Full-Stack Engineer',
    'hero.role.solver': 'Cloud Data & BI Practitioner',
    'about.detail': 'Based in Lyon, I work as a Data Scientist at The Adecco Group, designing cloud data workflows and actionable BI solutions. My background combines Data Science and AI with Full-Stack development, allowing me to take ideas from data exploration to reliable, user-focused applications.',
    'about.stat.projects': 'Projects',
    'about.stat.awards': 'Awards',
    'about.stat.certifications': 'Certifications',
    'about.highlight.ai.title': 'AI & Machine Learning',
    'about.highlight.ai.description': 'Exploring intelligent systems and neural networks',
    'about.highlight.fullstack.title': 'Full-Stack Development',
    'about.highlight.fullstack.description': 'Building end-to-end applications with modern technologies',
    'about.highlight.problem.title': 'Problem Solving',
    'about.highlight.problem.description': 'Tackling complex challenges with innovative approaches',
    'about.available': 'Currently Data Scientist at The Adecco Group',
    'education.subtitle': 'My educational journey in computer engineering and software development',
    'projects.subtitle': 'Innovative solutions spanning AI, web development, and embedded systems',
    'projects.loading': 'Loading preview…',
    'projects.preview': 'Diagram preview',
    'projects.viewDetails': 'View Details',
    'projects.achievements': 'Key Achievements:',
    'projects.techStack': 'Full Tech Stack:',
    'projects.viewCode': 'View Code',
    'projects.cta.title': 'Interested in my work?',
    'projects.cta.description': 'Check out my GitHub for more projects and contributions',
    'projects.cta.button': 'View GitHub Profile',

    'contact.connect': "Let's Connect",
    'contact.findOnline': 'Find Me Online',
    'contact.responseTime': 'Response Time',
    'contact.languages': 'Languages',
    'contact.timeZone': 'Time Zone',
    'contact.available': 'Available',
    'contact.yes': 'Yes',
    'contact.availableFor': 'Available for:',
    'contact.fullTime': 'Full-time opportunities',
    'contact.internship': 'Internship programs',
    'contact.freelance': 'Freelance projects',
    'contact.collaboration': 'Collaboration opportunities',
    'contact.ready': 'Ready to Connect?',
    'contact.readyDescription': "Send me an email and let's discuss how we can work together on exciting projects.",
    'contact.sendEmail': 'Send Email',
    'contact.footer': 'Built with React, TypeScript, and Tailwind CSS.',
    'contact.locationValue': 'France',
    'notFound.message': 'Oops! Page not found',
    'notFound.home': 'Return to Home',
    'projects.smartroute.period': 'Mar 2025 – May 2025',
    'projects.hackathon.period': 'May 2025',
    'projects.hackathon.rank': '7th Place',
    'projects.banking.period': 'May 2025 – Jun 2025',
    'projects.log.period': 'May 2025 – Jun 2025',
    'projects.chatbot.period': 'Apr 2025 – May 2025',
    'projects.puzzle.period': 'Mar 2024 – Jun 2024',
    'projects.lis.period': 'Nov 2024 – Jan 2025',
    'projects.airflow.period': 'Feb 2026',
    'projects.personal': 'Personal Project',
    'projects.category.webMl': 'Web Development & Machine Learning',
    'projects.category.aiNlp': 'AI & NLP',
    'projects.category.web': 'Web Development',
    'projects.category.aiChatbots': 'AI & Chatbots',
    'projects.category.computerVision': 'Computer Vision'
  },




  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.education': 'Formation',
    'nav.experience': 'Expérience',
    'nav.projects': 'Projets',
    'nav.skills': 'Compétences',
    'nav.certifications': 'Certifications',
    'nav.awards': 'Distinctions',
    'nav.contact': 'Contact',

    // Hero
    'hero.greeting': 'Bonjour, je suis',
    'hero.name': 'Othmane Abderrazik',
    'hero.title': 'Data Scientist',
    'hero.description': 'Data Scientist chez The Adecco Group, je construis des solutions de données cloud et des expériences BI impactantes, avec une forte orientation Data Science, IA et ingénierie Full-Stack.',
    'hero.specialization': 'Data Science, IA et ingénierie Full-Stack',
    'hero.cta.projects': 'Voir mes projets',
    'hero.contact': 'Me contacter',
    'hero.viewWork': 'Découvrir mon travail',
    'hero.cta.contact': 'Entrer en contact',

    // About
    'about.title': 'À propos de moi',
    'about.description': 'Data Scientist chez The Adecco Group, spécialisé en Data Science, IA, plateformes de données cloud et développement Full-Stack.',

    // Education
    'education.title': 'Formation académique',
    'education.eilco.degree': 'Diplôme d\'Ingénieur en Data Science et IA',
    'education.eilco.institution': "École d'Ingénieurs du Littoral Côte d'Opale (EILCO)",
    'education.eilco.location': 'Calais, France',
    'education.eilco.period': '2025 – En cours',
    'education.eilco.description': 'Formation avancée en génie informatique axée sur le développement logiciel, l\'intelligence artificielle et les systèmes embarqués.',
    'education.eilco.note': 'Programme de double diplomation',

    'education.ensa.combined.degree': 'Cycle Préparatoire + Cycle Ingénieur, Informatique',
    'education.ensa.combined.period': '2021 – 2025',
    'education.ensa.combined.description': 'Cycles préparatoire et ingénieur intégrés à l\'ENSA, couvrant les sciences fondamentales et les sujets avancés en génie informatique.',
    'education.ensa.institution': 'École Nationale des Sciences Appliquées (ENSA) Marrakech',
    'education.ensa.location': 'Marrakech, Maroc',

    'education.status.current': 'En cours',
    'education.status.completed': 'Terminé',

    // Experience
    'experience.title': 'Parcours professionnel',
    'experience.professional': 'Expérience professionnelle',
    'experience.leadership': 'Leadership et engagement',
    'experience.achievements': 'Réalisations principales :',
    'experience.seeDetails': 'Voir les détails',
    'experience.noImages': 'Aucune image disponible pour cette expérience.',
    
    // Professional Experience - UCAM
    'experience.ucam.title': 'Développeur Backend',
    'experience.ucam.company': 'Université Cadi Ayyad - Direction des Systèmes d’Information (DSI)',
    'experience.ucam.location': 'Marrakech, Maroc',
    'experience.ucam.period': 'Juillet – Août 2025',
    'experience.ucam.type': 'Stage',
    'experience.ucam.description': 'Contribution au développement backend d’une plateforme de suivi et de reporting des Objectifs de Développement Durable (ODD) pour les établissements universitaires. Conception et implémentation d’API REST sécurisées pour la gestion et la visualisation des indicateurs.',
    'experience.ucam.achievement1': 'Développement d’API REST sécurisées avec Django REST Framework et Django ORM',
    'experience.ucam.achievement2': 'Conception du schéma de base de données PostgreSQL et implémentation des modèles ODD',
    'experience.ucam.achievement3': 'Application des bonnes pratiques de sécurité web (authentification, autorisation, validation)',
    'experience.ucam.achievement4': 'Collaboration avec l’équipe DSI sur l’architecture et les revues de code',
    
    // Professional Experience - DELL
    'experience.dell.title': 'Stagiaire en Génie Logiciel',
    'experience.dell.company': 'DELL Technologies',
    'experience.dell.location': 'Casablanca, Maroc',
    'experience.dell.period': 'Mi-juillet – Mi-août 2024',
    'experience.dell.type': 'Stage',
    'experience.dell.description': 'Stage d\'immersion de 4 semaines axé sur l\'ingénierie logicielle et la transformation digitale au sein de DELL Technologies.',
    'experience.dell.achievement1': 'Collaboration avec des équipes pluridisciplinaires',
    'experience.dell.achievement2': 'Découverte des solutions technologiques d\'entreprise',
    'experience.dell.achievement3': 'Observation des processus de transformation numérique',
    'experience.dell.achievement4': 'Approfondissement de la compréhension des workflows d\'entreprise',
    'experience.dell.image1': 'En mission au bureau DELL Technologies de Casablanca',
    'experience.dell.image2': 'Installations et espaces de travail DELL Technologies',
    'experience.dell.image3': 'Couverture du rapport de stage - documentation complète du projet',

    // Professional Experience - DOFIC
    'experience.dofic.title': 'Ingénieur en Développement d\'Applications IA',
    'experience.dofic.company': 'DOFIC',
    'experience.dofic.location': 'Paris, France',
    'experience.dofic.period': 'Mai 2026 – Juillet 2026',
    'experience.dofic.type': 'Stage · Hybride',
    'experience.dofic.description': 'Stagiaire Ingénieur en Développement d\'Applications IA chez DOFIC, contribuant au développement d\'applications basées sur l\'IA, y compris des fonctionnalités mobiles multiplateformes, tout en appliquant des pratiques de gestion de projet et de prompt engineering.',
    'experience.dofic.achievement1': 'Développement et conteneurisation de composants applicatifs avec Docker',
    'experience.dofic.achievement2': 'Création de fonctionnalités mobiles multiplateformes avec React Native',
    'experience.dofic.achievement3': 'Gestion des tâches et des workflows avec Jira et GitLab',
    'experience.dofic.achievement4': 'Application de techniques de prompt engineering pour concevoir et optimiser des fonctionnalités basées sur l\'IA',
    'experience.adecco.title': 'Data Scientist — SDM Back Office BI',
    'experience.adecco.company': 'The Adecco Group',
    'experience.adecco.location': 'Lyon, France',
    'experience.adecco.period': 'Septembre 2026 – Aujourd’hui',
    'experience.adecco.type': 'Alternance',
    'experience.adecco.description': 'Conception et maintenance de workflows de données cloud pour SDM Back Office BI, à l’intersection de la Data Science, de la BI et des plateformes de données modernes.',
    'experience.adecco.achievement1': 'Conception et maintenance de workflows de données avec Microsoft Azure, Azure Databricks (Apache Spark, SQL et jobs automatisés) et Microsoft Fabric.',
    'experience.adecco.achievement2': 'Réalisation d’Exploratory Data Analysis (EDA) et création de visualisations de données à fort impact pour soutenir les opérations BI et métier.',


    'experience.superprof.title': 'Tuteur en Informatique et Mathématiques',
    'experience.superprof.company': 'Superprof',
    'experience.superprof.location': 'France · À distance',
    'experience.superprof.period': 'Sept. 2025 – Aujourd’hui',
    'experience.superprof.type': 'Freelance',
    'experience.superprof.description': 'Accompagnement personnalisé en informatique, programmation Python et mathématiques avancées afin de renforcer les capacités de raisonnement et de résolution de problèmes des étudiants.',
    'experience.superprof.achievement1': 'Cours particuliers en informatique, Python et mathématiques de niveau universitaire',
    'experience.superprof.achievement2': 'Explication des boucles, de la portée des variables, des mutations de listes et des algorithmes de tri à travers des exemples pratiques',
    'experience.superprof.achievement3': 'Accompagnement en statistiques, algèbre linéaire et relations de récurrence matricielles',
    'experience.superprof.achievement4': 'Création d’exercices et de quiz personnalisés pour améliorer le débogage, les pratiques de programmation et la confiance académique',

        
    // Extracurricular Activities - JLM
    'experience.jlm.title': 'Responsable de la Cellule Action Sociale',
    'experience.jlm.organization': 'JLM ENSA Marrakech',
    'experience.jlm.period': 'Nov 2023 – Mai 2025',
    'experience.jlm.description': 'Animation et coordination d\'actions sociales et solidaires, notamment des caravanes humanitaires et visites d\'orphelinats.',
    'experience.jlm.image1': 'Visite à l\'orphelinat Dar Bouidar - partage de joie et soutien',
    'experience.jlm.image2': 'Action solidaire au centre Dar Tifl',
    'experience.jlm.image3': 'Caravane humanitaire au village Douar Tamatiylt',
    
    // Extracurricular Activities - Enactus
    'experience.enactus.title': 'Membre de la Cellule Sponsoring et Partenariats',
    'experience.enactus.organization': 'Enactus ENSA Marrakech',
    'experience.enactus.period': 'Jan 2022 – Avr 2025',
    'experience.enactus.description': 'Participation active à la recherche de partenaires et à la gestion des relations sponsors pour l\'association.',
    'experience.enactus.image1': 'Organisation d\'hackathons et d\'événements d\'innovation',
    'experience.enactus.image2': 'Rencontre partenariat avec des entrepreneurs locaux',
    
    // Extracurricular Activities - BrainX
    'experience.brainx.title': 'Membre de la Cellule Formation et Projets',
    'experience.brainx.organization': 'BrainX - ENSA Marrakech',
    'experience.brainx.period': 'Nov 2023 – Juin 2024',
    'experience.brainx.description': 'Animation de sessions de formation et d\'ateliers pratiques sur l\'apprentissage automatique.',
    'experience.brainx.image1': 'Animation d\'ateliers Machine Learning pour étudiants',
    'experience.brainx.image2': 'Formation pratique en IA et science des données',

    // Projects
    'projects.title': 'Projets remarquables',
    'projects.smartroute': 'SmartRoute - Planification de Transport Intelligente',
    'projects.smartroute.description': 'Application web d\'optimisation d\'itinéraires basée sur les conditions de trafic et météorologiques, intégrant des algorithmes de graphes et des modèles d\'apprentissage automatique.',
    'projects.hackathon': 'Assistant Administratif Intelligent (HackAI)',
    'projects.hackathon.description': 'Assistant conversationnel en darija pour faciliter l\'accès aux informations administratives au Maroc, utilisant le traitement du langage naturel et la reconnaissance vocale.',
    'projects.chatbot': 'Chatbot Cuisine Marocaine',
    'projects.chatbot.description': 'Assistant virtuel intelligent pour la prise de commandes de plats marocains, utilisant le traitement du langage naturel pour l\'interprétation des intentions.',
    'projects.lis': 'Système d\'Information Laboratoire',
    'projects.lis.description': 'Système de gestion de laboratoire avec communication sans fil via ESP32 et synchronisation de données en temps réel.',
    'projects.puzzle': 'Reconstructeur de Puzzles d\'Images par IA',
    'projects.puzzle.description': 'Système intelligent de reconstitution automatique d\'images à partir de fragments désordonnés, utilisant des techniques de vision par ordinateur.',
    'projects.log_classification': 'LogPulse : Système de Classification Hybride',
    'projects.log_classification.description': 'Un moteur d\'analyse de logs multicouche combinant patterns Regex, embeddings BERT et raisonnement LLM (Groq). Doté d\'un pipeline d\'escalade intelligent basé sur la source pour une précision de 98% en monitoring et analytique.',
    'projects.airflow.title': 'Pipeline ETL Météo avec Airflow',
    'projects.airflow.description': "Pipeline ETL automatisé et orchestré avec Apache Airflow : extraction périodique des données météo de l'API Open-Meteo, transformation puis stockage dans PostgreSQL, avec une stack Dockerisée incluant Grafana pour la visualisation.",
    'projects.category.dataEngineering': 'Data Engineering',
    
    // Compétences
    "skills.title": "Compétences Techniques",
    "skills.languages": "Langages de Programmation",
    "skills.frameworks_libraries": "Frameworks & Bibliothèques",
    "skills.tools_platforms": "Outils & Plateformes",
    "skills.environments": "Environnements de Développement",


    // Certifications
    'certifications.title': 'Certifications',
    'certifications.description': 'Certifications professionnelles démontrant l\'expertise en IA, apprentissage automatique et développement logiciel',
    'certifications.subtitle': 'Certifications professionnelles démontrant l\'expertise en IA, apprentissage automatique et développement logiciel',
    'certifications.ml': 'Spécialisation en Apprentissage Automatique',
    'certifications.python': 'Python pour la Science des Données, IA et Développement',
    'certifications.algorithms': 'Algorithmes de Recherche, Tri et Indexation',
    'certifications.ml.description': 'Programme de spécialisation couvrant le deep learning, les réseaux de neurones et les techniques avancées d\'apprentissage automatique.',
    'certifications.python.description': 'Cours complet sur la programmation Python pour la science des données, le développement en IA et les projets pratiques.',
    'certifications.algorithms.description': 'Cours axé sur les algorithmes, les structures de données, le tri, la recherche et l\'analyse de complexité.',
    'certifications.skillsCovered': 'Compétences couvertes :',
    'certifications.credentialId': 'ID du certificat',
    'certifications.viewCredential': 'Voir le certificat',
    'certifications.learningPlatforms': 'Plateformes d\'apprentissage',
    'certifications.continuousLearning': 'Apprentissage continu',
    'certifications.continuousLearningDesc': 'J\'enrichis constamment mes connaissances par de nouvelles certifications et formations',
    'certifications.viewAllCredentials': 'Voir toutes les certifications',

    // Descriptions des plateformes d'apprentissage
    'certifications.platforms.coursera': 'Plateforme d\'apprentissage en ligne proposant des cours universitaires et des certificats professionnels.',
    'certifications.platforms.oracle': 'Formations orientées produit et programmes académiques sur bases de données et cloud.',
    'certifications.platforms.datacamp': 'Cours interactifs en science des données avec exercices pratiques.',
    'certifications.platforms.deepai': 'Cours spécialisés en IA dispensés par des experts du secteur.',
    'certifications.platforms.google': 'Documentation et formations sur les technologies et services cloud de Google.',
    'certifications.platforms.geeksforgeeks': 'Tutoriels de programmation et ressources pour algorithmes et entretiens.',

    'certifications.toeic': "TOEIC (Rapport de score numérique - ETS)",
    'certifications.toeic.description': "Rapport de score numérique TOEIC délivré par ETS Global. Certificat de compétence en anglais.",

    // Anthropic MCP certification
    'certifications.mcp': 'Introduction au Model Context Protocol (MCP)',
    'certifications.mcp.description': 'Certification obtenue suite au cours "Introduction to the Model Context Protocol" proposé par Anthropic Education. Vérification disponible via Skilljar.',
    
    // Awards
    'awards.title': 'Prix et reconnaissances',
    'awards.description': 'Reconnaissance de l\'excellence académique, en compétition et dans le leadership communautaire',
    'awards.participants': 'participants',
    'awards.seeDetails': 'Voir les détails',
    'awards.moreAchievements': 'Découvrir plus de réalisations ?',
    'awards.linkedinCta': 'Consultez mon profil LinkedIn pour un aperçu complet de mes accomplissements',
    'awards.viewLinkedin': 'Voir le profil LinkedIn',
    
    // Individual Awards
    'awards.hackai.title': '7ᵉ place – HackAI 2025',
    'awards.hackai.organization': 'UM6P - 1337',
    'awards.hackai.location': 'Ben Guérir, Maroc',
    'awards.hackai.date': 'Mai 2025',
    'awards.hackai.description': 'Développement d\'un assistant conversationnel en darija pour faciliter l\'accès aux informations administratives au Maroc.',
    'awards.hackai.category': 'Hackathon',
    'awards.hackai.rank': '7ᵉ',
    'awards.hackai.participants': '100+',
    
    'awards.gameofcodes.title': '1ʳᵉ place – Game Of Codes',
    'awards.gameofcodes.organization': 'ENSA Marrakech',
    'awards.gameofcodes.location': 'Marrakech, Maroc',
    'awards.gameofcodes.date': 'Mai 2024',
    'awards.gameofcodes.description': 'Victoire au concours de programmation compétitive centré sur la résolution de problèmes algorithmiques.',
    'awards.gameofcodes.category': 'Concours de programmation',
    'awards.gameofcodes.rank': '1ʳᵉ',
    'awards.gameofcodes.participants': '50+',
    
    'awards.excellence.title': 'Prix d\'Excellence',
    'awards.excellence.organization': 'Banque Populaire Marrakech-Safi',
    'awards.excellence.location': 'Marrakech, Maroc',
    'awards.excellence.date': 'Déc 2021',
    'awards.excellence.description': 'Distinction pour d\'exceptionnelles performances académiques et un potentiel de leadership reconnu.',
    'awards.excellence.category': 'Excellence académique',
    'awards.excellence.rank': 'Lauréat',
    'awards.excellence.participants': 'Régional',

    // Contact
    'contact.title': 'Prenons contact',
    'contact.description': 'Échangeons ensemble sur les opportunités en science des données, intelligence artificielle et développement logiciel.',
    'contact.email': 'E-mail',
    'contact.location': 'Localisation',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
    'contact.leetcode': 'LeetCode',
    'contact.hackerrank': 'HackerRank',

    'hero.role.student': 'Data Scientist chez The Adecco Group',
    'hero.role.developer': 'Spécialiste Data Science et IA',
    'hero.role.enthusiast': 'Ingénieur Full-Stack',
    'hero.role.solver': 'Praticien Cloud Data et BI',
    'about.detail': 'Basé à Lyon, je travaille comme Data Scientist chez The Adecco Group, où je conçois des workflows de données cloud et des solutions BI actionnables. Mon parcours combine la Data Science et l’IA avec le développement Full-Stack, ce qui me permet de transformer l’exploration des données en applications fiables et centrées sur les utilisateurs.',
    'about.stat.projects': 'Projets',
    'about.stat.awards': 'Distinctions',
    'about.stat.certifications': 'Certifications',
    'about.highlight.ai.title': 'IA et Machine Learning',
    'about.highlight.ai.description': 'Explorer les systèmes intelligents et les réseaux de neurones',
    'about.highlight.fullstack.title': 'Développement Full-Stack',
    'about.highlight.fullstack.description': 'Créer des applications complètes avec des technologies modernes',
    'about.highlight.problem.title': 'Résolution de problèmes',
    'about.highlight.problem.description': 'Relever des défis complexes grâce à des approches innovantes',
    'about.available': 'Actuellement Data Scientist chez The Adecco Group',
    'education.subtitle': 'Mon parcours en ingénierie informatique et développement logiciel',
    'projects.subtitle': 'Des solutions innovantes en IA, développement web et systèmes embarqués',
    'projects.loading': 'Chargement de l’aperçu…',
    'projects.preview': 'Aperçu du diagramme',
    'projects.viewDetails': 'Voir les détails',
    'projects.achievements': 'Réalisations clés :',
    'projects.techStack': 'Stack technique complète :',
    'projects.viewCode': 'Voir le code',
    'projects.cta.title': 'Intéressé par mon travail ?',
    'projects.cta.description': 'Découvrez mon GitHub pour plus de projets et de contributions',
    'projects.cta.button': 'Voir le profil GitHub',
    'projects.banking.title': 'Système de gestion bancaire en ligne',
    'projects.banking.description': 'Une plateforme bancaire web pour gérer les clients, les comptes et les transactions financières avec une authentification sécurisée.',
    'projects.log.title': 'LogPulse : analyse hybride des logs',
    'contact.connect': 'Restons en contact',
    'contact.findOnline': 'Me retrouver en ligne',
    'contact.responseTime': 'Délai de réponse',
    'contact.languages': 'Langues',
    'contact.timeZone': 'Fuseau horaire',
    'contact.available': 'Disponible',
    'contact.yes': 'Oui',
    'contact.availableFor': 'Disponible pour :',
    'contact.fullTime': 'Opportunités à temps plein',
    'contact.internship': 'Programmes de stage',
    'contact.freelance': 'Projets freelance',
    'contact.collaboration': 'Opportunités de collaboration',
    'contact.ready': 'Prêt à échanger ?',
    'contact.readyDescription': 'Envoyez-moi un e-mail et discutons de la manière dont nous pouvons collaborer sur des projets stimulants.',
    'contact.sendEmail': 'Envoyer un e-mail',
    'contact.footer': 'Créé avec React, TypeScript et Tailwind CSS.',
    'contact.locationValue': 'France',
    'notFound.message': 'Oups ! Page introuvable',
    'notFound.home': 'Retour à l’accueil',
    'projects.smartroute.period': 'Mars 2025 – Mai 2025',
    'projects.hackathon.period': 'Mai 2025',
    'projects.hackathon.rank': '7ᵉ place',
    'projects.banking.period': 'Mai 2025 – Juin 2025',
    'projects.log.period': 'Mai 2025 – Juin 2025',
    'projects.chatbot.period': 'Avr. 2025 – Mai 2025',
    'projects.puzzle.period': 'Mars 2024 – Juin 2024',
    'projects.lis.period': 'Nov. 2024 – Janv. 2025',
    'projects.airflow.period': 'Fév 2026',
    'projects.personal': 'Projet personnel',
    'projects.category.webMl': 'Développement web et Machine Learning',
    'projects.category.aiNlp': 'IA et NLP',
    'projects.category.web': 'Développement web',
    'projects.category.aiChatbots': 'IA et chatbots',
    'projects.category.computerVision': 'Vision par ordinateur'
  },




  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'نبذة عني',
    'nav.education': 'التكوين',
    'nav.experience': 'الخبرة',
    'nav.projects': 'المشاريع',
    'nav.skills': 'المهارات',
    'nav.certifications': 'الشهادات',
    'nav.awards': 'الجوائز',
    'nav.contact': 'التواصل',

    // Hero
    'hero.greeting': 'مرحباً، أنا',
    'hero.name': 'عثمان عبد الرازق',
    'hero.title': 'Data Scientist',
    'hero.description': 'أعمل Data Scientist في The Adecco Group، وأبني حلول بيانات سحابية وتجارب BI مؤثرة مع تركيز قوي على علوم البيانات والذكاء الاصطناعي وهندسة Full-Stack.',
    'hero.specialization': 'علوم البيانات والذكاء الاصطناعي وهندسة Full-Stack',
    'hero.cta.projects': 'استعرض مشاريعي',
    'hero.contact': 'تواصل معي',
    'hero.viewWork': 'اكتشف أعمالي',
    'hero.cta.contact': 'ابدأ التواصل',

    // About
    'about.title': 'نبذة عني',
    'about.description': 'Data Scientist في The Adecco Group، متخصص في علوم البيانات والذكاء الاصطناعي ومنصات البيانات السحابية وتطوير Full-Stack.',

    // Education
    'education.title': 'المسار الأكاديمي',
    'education.eilco.degree': 'شهادة مهندس في علوم البيانات والذكاء الاصطناعي',
    'education.eilco.institution': "مدرسة مهندسي الساحل كوت دوبال (EILCO)",
    'education.eilco.location': 'كاليه، فرنسا',
    'education.eilco.period': '2025 – جاري',
    'education.eilco.description': 'برنامج متقدم في هندسة المعلوميات يركز على تطوير البرمجيات ,الذكاء الاصطناعي والأنظمة المدمجة.',
    'education.eilco.note': 'برنامج مزدوج الشهادة',

    'education.ensa.combined.degree': 'التحضيري + دورة الهندسة، المعلوميات',
    'education.ensa.combined.period': '2021 – 2025',
    'education.ensa.combined.description': 'دورات التحضيرية والهندسة المتكاملة في ENSA، تغطي العلوم الأساسية ومواضيع متقدمة في هندسة المعلوميات.',
    'education.ensa.institution': 'المدرسة الوطنية للعلوم التطبيقية (ENSA) مراكش',
    'education.ensa.location': 'مراكش، المغرب',

    'education.status.current': 'جاري',
    'education.status.completed': 'مكتمل',

    // Experience
    'experience.title': 'المسار المهني',
    'experience.professional': 'التجربة المهنية',
    'experience.leadership': 'القيادة والمشاركة',
    'experience.achievements': 'الإنجازات الرئيسية:',
    'experience.seeDetails': 'عرض التفاصيل',
    'experience.noImages': 'لا توجد صور متاحة لهذه التجربة.',
    
    // Professional Experience - UCAM
    'experience.ucam.title': 'مطور باك-إند',
    'experience.ucam.company': 'جامعة القاضي عياض - مديرية أنظمة المعلومات (DSI)',
    'experience.ucam.location': 'مراكش، المغرب',
    'experience.ucam.period': 'يوليوز – غشت 2025',
    'experience.ucam.type': 'تدريب',
    'experience.ucam.description': 'المساهمة في تطوير الجانب الخلفي لمنصة تتبع وإعداد تقارير أهداف التنمية المستدامة للمؤسسات الجامعية. تصميم وتنفيذ واجهات برمجة تطبيقات REST آمنة لإدارة وعرض المؤشرات.',
    'experience.ucam.achievement1': 'تطوير واجهات REST آمنة باستخدام Django REST Framework و Django ORM',
    'experience.ucam.achievement2': 'تصميم هيكل قاعدة بيانات PostgreSQL وتنفيذ نماذج مؤشرات التنمية المستدامة',
    'experience.ucam.achievement3': 'تطبيق أفضل ممارسات أمان الويب (المصادقة، التفويض، التحقق من المدخلات)',
    'experience.ucam.achievement4': 'التعاون مع فريق الـ DSI في الهندسة المعمارية ومراجعات الكود',
    
    // Professional Experience - DELL
    'experience.dell.title': 'متدرب في هندسة البرمجيات',
    'experience.dell.company': 'DELL Technologies',
    'experience.dell.location': 'الدار البيضاء، المغرب',
    'experience.dell.period': 'منتصف يوليو – منتصف أغسطس 2024',
    'experience.dell.type': 'تدريب',
    'experience.dell.description': 'تدريب انغماسي لمدة 4 أسابيع يركز على هندسة البرمجيات والتحول الرقمي في شركة DELL Technologies.',
    'experience.dell.achievement1': 'تعاون مع فرق متعددة التخصصات',
    'experience.dell.achievement2': 'اكتشاف الحلول التقنية للمؤسسات',
    'experience.dell.achievement3': 'مراقبة عمليات التحول الرقمي',
    'experience.dell.achievement4': 'تعميق فهم سير العمل في المؤسسات',
    'experience.dell.image1': 'العمل في مكتب DELL Technologies بالدار البيضاء',
    'experience.dell.image2': 'منشآت ومساحات العمل في DELL Technologies',
    'experience.dell.image3': 'غلاف تقرير التدريب - توثيق شامل للمشروع',

    // Professional Experience - DOFIC
    'experience.dofic.title': 'مهندس تطوير تطبيقات الذكاء الاصطناعي',
    'experience.dofic.company': 'DOFIC',
    'experience.dofic.location': 'باريس، فرنسا',
    'experience.dofic.period': 'ماي 2026 – يوليوز 2026',
    'experience.dofic.type': 'تدريب · مختلطة',
    'experience.dofic.description': 'أعمل كمتدرب مهندس تطوير تطبيقات الذكاء الاصطناعي في DOFIC، حيث أساهم في تطوير تطبيقات مدعومة بالذكاء الاصطناعي، بما في ذلك ميزات متعددة المنصات للهاتف، مع تطبيق ممارسات إدارة المشاريع وهندسة الأوامر (Prompt Engineering).',
    'experience.dofic.achievement1': 'تطوير وتغليف مكونات التطبيقات باستخدام Docker',
    'experience.dofic.achievement2': 'بناء ميزات متعددة المنصات للهاتف باستخدام React Native',
    'experience.dofic.achievement3': 'إدارة المهام وسير العمل باستخدام Jira و GitLab',
    'experience.dofic.achievement4': 'تطبيق تقنيات هندسة الأوامر لتصميم وتحسين ميزات مدعومة بالذكاء الاصطناعي',
    'experience.adecco.title': 'Data Scientist — SDM Back Office BI',
    'experience.adecco.company': 'The Adecco Group',
    'experience.adecco.location': 'ليون، فرنسا',
    'experience.adecco.period': 'سبتمبر 2026 – حتى الآن',
    'experience.adecco.type': 'برنامج التناوب',
    'experience.adecco.description': 'تصميم وصيانة مسارات عمل البيانات السحابية لفريق SDM Back Office BI، مع الجمع بين علوم البيانات وBI وممارسات منصات البيانات الحديثة.',
    'experience.adecco.achievement1': 'تصميم وصيانة مسارات عمل البيانات باستخدام Microsoft Azure وAzure Databricks ‏(Apache Spark وSQL والمهام المؤتمتة) وMicrosoft Fabric.',
    'experience.adecco.achievement2': 'إجراء Exploratory Data Analysis ‏(EDA) وبناء تصورات بيانات مؤثرة لدعم عمليات BI والأعمال.',


    'experience.superprof.title': 'مدرّس علوم الحاسوب والرياضيات',
    'experience.superprof.company': 'Superprof',
    'experience.superprof.location': 'فرنسا · عن بُعد',
    'experience.superprof.period': 'سبتمبر 2025 – حتى الآن',
    'experience.superprof.type': 'عمل حر',
    'experience.superprof.description': 'تقديم دروس فردية مخصصة في علوم الحاسوب وبرمجة Python والرياضيات المتقدمة، مع مساعدة الطلاب على تطوير مهارات التحليل وحل المشكلات.',
    'experience.superprof.achievement1': 'تقديم دروس في علوم الحاسوب وPython والرياضيات الجامعية',
    'experience.superprof.achievement2': 'شرح الحلقات البرمجية ونطاق المتغيرات وتعديلات القوائم وخوارزميات الترتيب بأمثلة عملية',
    'experience.superprof.achievement3': 'شرح الإحصاء والجبر الخطي والعلاقات التكرارية المعتمدة على المصفوفات',
    'experience.superprof.achievement4': 'إعداد تمارين واختبارات مخصصة لتحسين تصحيح الأخطاء وممارسات البرمجة والثقة الأكاديمية',

        
    // Extracurricular Activities - JLM
    'experience.jlm.title': 'مسؤول خلية العمل الاجتماعي',
    'experience.jlm.organization': 'JLM ENSA مراكش',
    'experience.jlm.period': 'نوفمبر 2023 – مايو 2025',
    'experience.jlm.description': 'تنظيم وتنسيق الأنشطة الاجتماعية والتضامنية، خاصة القوافل الإنسانية وزيارات دور الأيتام.',
    'experience.jlm.image1': 'زيارة دار بويدار للأيتام - نشر الفرح والدعم',
    'experience.jlm.image2': 'عمل تضامني في مركز دار الطفل',
    'experience.jlm.image3': 'قافلة إنسانية لقرية دوار تماطيلت',
    
    // Extracurricular Activities - Enactus
    'experience.enactus.title': 'عضو في خلية الرعاية والشراكات',
    'experience.enactus.organization': 'Enactus ENSA مراكش',
    'experience.enactus.period': 'يناير 2022 – أبريل 2025',
    'experience.enactus.description': 'مشاركة فعالة في البحث عن الشركاء وإدارة علاقات الرعاة للجمعية.',
    'experience.enactus.image1': 'تنظيم الهاكاثونات وفعاليات الابتكار',
    'experience.enactus.image2': 'لقاء شراكة مع رواد أعمال محليين',
    
    // Extracurricular Activities - BrainX
    'experience.brainx.title': 'عضو في خلية التكوين والمشاريع',
    'experience.brainx.organization': 'BrainX - ENSA مراكش',
    'experience.brainx.period': 'نوفمبر 2023 – يونيو 2024',
    'experience.brainx.description': 'تنشيط دورات تكوينية وورشات عملية حول التعلم الآلي.',
    'experience.brainx.image1': 'تنشيط ورشات التعلم الآلي للطلاب',
    'experience.brainx.image2': 'تكوين عملي في الذكاء الاصطناعي وعلوم البيانات',

    // Projects
    'projects.title': 'مشاريع مميزة',
    'projects.smartroute': 'SmartRoute - تخطيط النقل الذكي',
    'projects.smartroute.description': 'تطبيق ويب لتحسين المسارات بناءً على ظروف المرور والطقس، يدمج خوارزميات الرسوم البيانية ونماذج التعلم الآلي.',
    'projects.hackathon': 'مساعد إداري ذكي (HackAI)',
    'projects.hackathon.description': 'مساعد محادثة بالدارجة لتسهيل الوصول للمعلومات الإدارية في المغرب، باستخدام معالجة اللغة الطبيعية والتعرف الصوتي.',
    'projects.chatbot': 'روبوت المطبخ المغربي',
    'projects.chatbot.description': 'مساعد افتراضي ذكي لاستقبال طلبات الأطباق المغربية، باستخدام معالجة اللغة الطبيعية لتفسير النوايا.',
    'projects.lis': 'نظام معلومات المختبر',
    'projects.lis.description': 'نظام إدارة المختبر مع تواصل لاسلكي عبر ESP32 ومزامنة البيانات في الوقت الفعلي.',
    'projects.puzzle': 'مُعيد تركيب الألغاز المصورة بالذكاء الاصطناعي',
    'projects.puzzle.description': 'نظام ذكي لإعادة تركيب الصور تلقائياً من قطع مبعثرة، باستخدام تقنيات الرؤية الحاسوبية.',
    'projects.log_classification': 'LogPulse: نظام تصنيف السجلات الهجين',
    'projects.log_classification.description': 'محرك تحليل سجلات متعدد الطبقات يجمع بين الأنماط المنتظمة (Regex)، وتقنيات BERT، ونماذج اللغة الكبيرة (Groq). يتميز بمسار تصعيد ذكي يعتمد على مصدر البيانات لضمان دقة عالية في المراقبة والتحليل.',
    'projects.airflow.title': 'خط معالجة بيانات الطقس (ETL) باستخدام Airflow',
    'projects.airflow.description': 'خط معالجة بيانات ETL آلي تتم إدارته بواسطة Apache Airflow، يستخرج بيانات الطقس دورياً من واجهة Open-Meteo API، ثم يحوّلها ويخزّنها في PostgreSQL، مع بيئة عمل مُحاوَية باستخدام Docker وتشمل Grafana لعرض البيانات.',
    'projects.airflow.period': 'فبراير 2026',
    'projects.category.dataEngineering': 'هندسة البيانات',
    
    // المهارات
    "skills.title": "المهارات التقنية",
    "skills.languages": "لغات البرمجة",
    "skills.frameworks_libraries": "الأطر والمكتبات",
    "skills.tools_platforms": "الأدوات والمنصات",
    "skills.environments": "بيئات التطوير",


    // Certifications
    'certifications.title': 'الشهادات',
    'certifications.description': 'شهادات مهنية تُظهر الخبرة في الذكاء الاصطناعي والتعلم الآلي وتطوير البرمجيات',
    'certifications.subtitle': 'شهادات مهنية تُظهر الخبرة في الذكاء الاصطناعي والتعلم الآلي وتطوير البرمجيات',
    'certifications.ml': 'تخصص في التعلم الآلي',
    'certifications.python': 'بايثون لعلوم البيانات والذكاء الاصطناعي والتطوير',
    'certifications.algorithms': 'خوارزميات البحث والترتيب والفهرسة',
    'certifications.ml.description': 'برنامج تخصصي يغطي التعلم العميق، الشبكات العصبية، وتقنيات التعلم الآلي المتقدمة.',
    'certifications.python.description': 'دورة شاملة في برمجة بايثون لعلوم البيانات وتطوير الذكاء الاصطناعي والمشاريع العملية.',
    'certifications.algorithms.description': 'دورة تركز على الخوارزميات، هياكل البيانات، الفرز، البحث، وتحليل التعقيد.',
    'certifications.skillsCovered': 'المهارات المشمولة:',
    'certifications.credentialId': 'رقم الشهادة',
    'certifications.viewCredential': 'عرض الشهادة',
    'certifications.learningPlatforms': 'منصات التعلم',
    'certifications.continuousLearning': 'التعلم المستمر',
    'certifications.continuousLearningDesc': 'أعمل دائماً على توسيع معرفتي من خلال شهادات ودورات جديدة',
    'certifications.viewAllCredentials': 'عرض جميع الشهادات',

    // وصف منصات التعلم
    'certifications.platforms.coursera': 'منصة تعليمية عبر الإنترنت تقدم دورات جامعية وشهادات مهنية.',
    'certifications.platforms.oracle': 'برامج تدريبية رسمية ومناهج أكاديمية حول قواعد البيانات والحوسبة السحابية.',
    'certifications.platforms.datacamp': 'دورات تفاعلية في علم البيانات مع تمارين ترميز عملية.',
    'certifications.platforms.deepai': 'دورات متخصصة في الذكاء الاصطناعي يقدمها خبراء الصناعة.',
    'certifications.platforms.google': 'وثائق وتدريبات حول تقنيات وخدمات جوجل السحابية.',
    'certifications.platforms.geeksforgeeks': 'دروس برمجة وموارد للتدرب على الخوارزميات والمقابلات.',

    'certifications.toeic': 'TOEIC (تقرير الدرجات الرقمي - ETS)',
    'certifications.toeic.description': 'تقرير الدرجات الرقمي لـ TOEIC صادر عن ETS Global. شهادة إثبات مهارات اللغة الإنجليزية.',

    // Anthropic MCP certification
    'certifications.mcp': 'مقدمة في بروتوكول سياق النموذج (MCP)',
    'certifications.mcp.description': 'أكملت دورة مقدمة في بروتوكول سياق النموذج المُقدَّمة من Anthropic Education. يمكن التحقق من الشهادة عبر Skilljar.',

    // Awards
    'awards.title': 'الجوائز والتقديرات',
    'awards.description': 'تقدير للتميز الأكاديمي والمسابقات والقيادة المجتمعية',
    'awards.participants': 'مشارك',
    'awards.seeDetails': 'عرض التفاصيل',
    'awards.moreAchievements': 'تريد اكتشاف المزيد من الإنجازات؟',
    'awards.linkedinCta': 'تفضل بزيارة ملفي الشخصي على LinkedIn لاطلاع شامل على إنجازاتي',
    'awards.viewLinkedin': 'عرض الملف الشخصي على LinkedIn',
    
    // Individual Awards
    'awards.hackai.title': 'المركز السابع – HackAI 2025',
    'awards.hackai.organization': 'UM6P - 1337',
    'awards.hackai.location': 'بن جرير، المغرب',
    'awards.hackai.date': 'مايو 2025',
    'awards.hackai.description': 'تطوير مساعد محادثة بالدارجة لتسهيل الوصول للمعلومات الإدارية في المغرب.',
    'awards.hackai.category': 'هاكاثون',
    'awards.hackai.rank': 'السابع',
    'awards.hackai.participants': '100+',
    
    'awards.gameofcodes.title': 'المركز الأول – Game Of Codes',
    'awards.gameofcodes.organization': 'ENSA مراكش',
    'awards.gameofcodes.location': 'مراكش، المغرب',
    'awards.gameofcodes.date': 'مايو 2024',
    'awards.gameofcodes.description': 'الفوز في مسابقة البرمجة التنافسية المتخصصة في حل المشكلات الخوارزمية.',
    'awards.gameofcodes.category': 'مسابقة برمجة',
    'awards.gameofcodes.rank': 'الأول',
    'awards.gameofcodes.participants': '50+',
    
    'awards.excellence.title': 'جائزة التميز',
    'awards.excellence.organization': 'البنك الشعبي مراكش-آسفي',
    'awards.excellence.location': 'مراكش، المغرب',
    'awards.excellence.date': 'ديسمبر 2021',
    'awards.excellence.description': 'تقدير للأداء الأكاديمي الاستثناري وإمكانيات القيادة المعترف بها.',
    'awards.excellence.category': 'التميز الأكاديمي',
    'awards.excellence.rank': 'فائز',
    'awards.excellence.participants': 'جهوي',

    // Contact
    'contact.title': 'لنتواصل',
    'contact.description': 'لنتبادل الأفكار حول الفرص في علوم البيانات والذكاء الاصطناعي وتطوير البرمجيات.',
    'contact.email': 'البريد الإلكتروني',
    'contact.location': 'الموقع',
    'contact.linkedin': 'لينكد إن',
    'contact.github': 'جيت هاب',
    'contact.leetcode': 'ليت كود',
    'contact.hackerrank': 'هاكر رانك',

    'hero.role.student': 'Data Scientist في The Adecco Group',
    'hero.role.developer': 'متخصص في علوم البيانات والذكاء الاصطناعي',
    'hero.role.enthusiast': 'مهندس Full-Stack',
    'hero.role.solver': 'ممارس Cloud Data وBI',
    'about.detail': 'أعمل من ليون كـ Data Scientist في The Adecco Group، حيث أصمم مسارات عمل البيانات السحابية وحلول BI قابلة للتنفيذ. تجمع خلفيتي بين علوم البيانات والذكاء الاصطناعي وتطوير Full-Stack، ما يسمح لي بتحويل استكشاف البيانات إلى تطبيقات موثوقة ومركزة على المستخدم.',
    'about.stat.projects': 'المشاريع',
    'about.stat.awards': 'الجوائز',
    'about.stat.certifications': 'الشهادات',
    'about.highlight.ai.title': 'الذكاء الاصطناعي وMachine Learning',
    'about.highlight.ai.description': 'استكشاف الأنظمة الذكية والشبكات العصبية',
    'about.highlight.fullstack.title': 'تطوير Full-Stack',
    'about.highlight.fullstack.description': 'بناء تطبيقات متكاملة بتقنيات حديثة',
    'about.highlight.problem.title': 'حل المشكلات',
    'about.highlight.problem.description': 'مواجهة التحديات المعقدة بأساليب مبتكرة',
    'about.available': 'أعمل حالياً Data Scientist في The Adecco Group',
    'education.subtitle': 'مسيرتي التعليمية في هندسة الحاسوب وتطوير البرمجيات',
    'projects.subtitle': 'حلول مبتكرة في الذكاء الاصطناعي وتطوير الويب والأنظمة المضمنة',
    'projects.loading': 'جارٍ تحميل المعاينة…',
    'projects.preview': 'معاينة المخطط',
    'projects.viewDetails': 'عرض التفاصيل',
    'projects.achievements': 'أبرز الإنجازات:',
    'projects.techStack': 'المكدس التقني الكامل:',
    'projects.viewCode': 'عرض الكود',
    'projects.cta.title': 'مهتم بأعمالي؟',
    'projects.cta.description': 'اطّلع على GitHub الخاص بي لمزيد من المشاريع والمساهمات',
    'projects.cta.button': 'عرض ملف GitHub',
    'projects.banking.title': 'نظام إدارة الخدمات البنكية',
    'projects.banking.description': 'منصة مصرفية على الويب لإدارة العملاء والحسابات والمعاملات المالية مع مصادقة آمنة.',
    'projects.log.title': 'LogPulse: تحليل هجين للسجلات',
    'contact.connect': 'لنتواصل',
    'contact.findOnline': 'تجدني على الإنترنت',
    'contact.responseTime': 'وقت الاستجابة',
    'contact.languages': 'اللغات',
    'contact.timeZone': 'المنطقة الزمنية',
    'contact.available': 'متاح',
    'contact.yes': 'نعم',
    'contact.availableFor': 'متاح من أجل:',
    'contact.fullTime': 'فرص عمل بدوام كامل',
    'contact.internship': 'برامج تدريب',
    'contact.freelance': 'مشاريع مستقلة',
    'contact.collaboration': 'فرص تعاون',
    'contact.ready': 'هل أنت مستعد للتواصل؟',
    'contact.readyDescription': 'أرسل لي بريداً إلكترونياً ولنناقش كيف يمكننا العمل معاً على مشاريع مميزة.',
    'contact.sendEmail': 'إرسال بريد إلكتروني',
    'contact.footer': 'بُني باستخدام React وTypeScript وTailwind CSS.',
    'contact.locationValue': 'فرنسا',
    'notFound.message': 'عذراً! الصفحة غير موجودة',
    'notFound.home': 'العودة إلى الرئيسية',
    'projects.smartroute.period': 'مارس 2025 – مايو 2025',
    'projects.hackathon.period': 'مايو 2025',
    'projects.hackathon.rank': 'المركز السابع',
    'projects.banking.period': 'مايو 2025 – يونيو 2025',
    'projects.log.period': 'مايو 2025 – يونيو 2025',
    'projects.chatbot.period': 'أبريل 2025 – مايو 2025',
    'projects.puzzle.period': 'مارس 2024 – يونيو 2024',
    'projects.lis.period': 'نوفمبر 2024 – يناير 2025',
    'projects.personal': 'مشروع شخصي',
    'projects.category.webMl': 'تطوير الويب وMachine Learning',
    'projects.category.aiNlp': 'الذكاء الاصطناعي وNLP',
    'projects.category.web': 'تطوير الويب',
    'projects.category.aiChatbots': 'الذكاء الاصطناعي وChatbots',
    'projects.category.computerVision': 'الرؤية الحاسوبية'
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en')

  // sync document direction and html lang for RTL support
  useEffect(() => {
    try {
      document.body.dir = language === 'ar' ? 'rtl' : 'ltr'
      document.documentElement.lang = language
    } catch (e) {
      // noop for non-browser environments
    }
  }, [language])

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
