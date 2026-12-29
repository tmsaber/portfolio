/* ==========================================================================
   Mohamed Saber TATA Portfolio — Application Script
   Build-free vanilla JS: i18n (EN/FR), Dual Theme, Hash Router,
   Interactive ML Workflow Inspector, Project Filters & Accessible States.
   ========================================================================== */

(function () {
  'use strict';

  /* =====================================================
     Configuration — External Links & Local CV Files
     Empty string hides the link; fallback appears if none.
     ===================================================== */
  const CONFIG = {
    email: 'tmsaber221@gmail.com',
    linkedin: 'https://www.linkedin.com/in/mohamed-saber-tata-85740b398',
    github: 'https://github.com/tmsaber',
    cv: { en: 'cv_en.pdf', fr: 'cv_fr.pdf', ar: 'cv_en.pdf' }
  };

  /* =====================================================
     Trilingual Dictionary (EN / FR / AR)
     ===================================================== */
  const I18N = {
    en: {
      'person.brandName': 'Mohamed Saber TATA',
      'person.heroName': 'Mohamed Saber TATA',
      'person.heroLatin': '',
      'person.titleSuffix': 'Mohamed Saber TATA',
      'title.home': 'Mohamed Saber TATA | Data Science Engineer Portfolio',
      'meta.desc': 'Portfolio of Mohamed Saber TATA, Data Science engineering student: machine learning, NLP, computer vision and time-series forecasting projects.',
      'skip.toMain': 'Skip to main content',
      'aria.backToTop': 'Back to top',
      'aria.primaryNav': 'Primary',
      'aria.mobileNav': 'Mobile',
      'aria.language': 'Language',
      'aria.themeToggle': 'Toggle light or dark theme',
      'aria.openMenu': 'Open menu',
      'aria.closeMenu': 'Close menu',
      'aria.workflow': 'Illustrative machine learning workflow',
      'aria.expertise': 'Expertise',
      'aria.highlights': 'Highlights',
      'aria.technology': 'Technology',
      'aria.filterProjects': 'Filter projects',
      'aria.caseStudySections': 'Case study sections',

      'header.role': 'DATA SCIENCE ENGINEER',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.experience': 'Experience',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',
      'nav.downloadCv': 'Download CV',

      'hero.badge': 'Portfolio / Machine Learning & Data Science',
      'hero.subtitle': 'Data Science Engineer',
      'hero.desc': 'Transforming complex data into predictive intelligence, machine learning systems, and high-impact digital solutions.',
      'hero.ctaProjects': 'View Projects',

      'workflow.topbar': 'ml-workflow // overview',
      'workflow.illustrative': 'ILLUSTRATIVE',
      'workflow.label': 'Machine Learning Workflow',
      'workflow.heading': 'From raw data to working models',
      'workflow.stage.data': 'Data',
      'workflow.stage.features': 'Features',
      'workflow.stage.model': 'Model',
      'workflow.stage.evaluate': 'Evaluate',
      'workflow.chartLabel': 'Training progress (illustrative)',
      'workflow.noRealData': 'no real data',

      'wf.data.title': 'Data Ingestion & Cleaning',
      'wf.data.desc': 'Collect, deduplicate, and normalize noisy text, time-series logs, and multi-source image datasets.',
      'wf.features.title': 'Feature & Representation Engineering',
      'wf.features.desc': 'Transform Darija text, exogenous calendar/Spot signals, and normalized image tensors into model-ready inputs.',
      'wf.model.title': 'Model Training & Architecture Selection',
      'wf.model.desc': 'Train and benchmark statistical, classical ML, and deep learning architectures for each task.',
      'wf.evaluate.title': 'Evaluation & Deployment',
      'wf.evaluate.desc': 'Validate with task-appropriate metrics (Macro F1, test accuracy, forecast error) and serve via API or dashboard.',

      'about.title': 'Data science, built end to end',
      'about.copy': "I'm a final-year (5th-year) Data Science engineering student at Université Badji Mokhtar-Annaba, based in Annaba, Algeria. I work across machine learning, NLP, computer vision and web development, and I like taking a project from raw data to something people can actually use, with Python, TensorFlow, PyTorch and React.",

      'skills.ml.title': 'Machine Learning & AI',
      'skills.ml.desc': 'Supervised and unsupervised learning, NLP, reinforcement learning, and decision-making under uncertainty.',
      'skills.da.title': 'Data Analysis',
      'skills.da.desc': 'Data cleaning, preprocessing and feature engineering for tabular, text and image data.',
      'skills.dl.title': 'Deep Learning & Vision',
      'skills.dl.desc': 'Image classification and facial expression recognition with TensorFlow, PyTorch and computer vision tools.',
      'skills.pm.title': 'Predictive Modeling',
      'skills.pm.desc': 'Time-series forecasting (SARIMAX), classification and optimization models.',

      'stats.projects': 'Projects Built',
      'stats.degree': 'Degree Expected',
      'stats.year': 'Final Year',
      'stats.field': 'Data Science Eng.',
      'stats.cta': 'View My Work',
      'tech.heading': 'Core Technology Ecosystem',

      'exp.eyebrow': 'Career journey & academic background',
      'exp.title': 'Experience & Education',
      'exp.lead': 'A timeline of academic specialization in Data Science and hands-on professional immersion.',
      'exp.edu.badge': 'Education',
      'exp.edu.title': 'Engineering Student, Computer Science (Data Science)',
      'exp.edu.org': 'Université Badji Mokhtar-Annaba, Faculty of Technology',
      'exp.edu.modulesLabel': 'Advanced modules:',
      'exp.edu.modules': 'Generative AI, Computer Vision, NLP, Reinforcement Learning, Uncertainty Management.',
      'exp.intern.badge': 'Internship',
      'exp.intern.date': 'Mar – Apr 2026 · 7 working days',
      'exp.intern.title': 'IT & Information Systems Intern',
      'exp.intern.org': "Port d'Annaba",
      'exp.location': 'Annaba, Algeria',
      'exp.intern.b1': "Analyzed the port's information system and how it supports operations.",
      'exp.intern.b2': 'Mapped the main business processes: vessel management, cargo and container handling, and billing.',
      'exp.intern.b3': 'Studied the network architecture and infrastructure of the IT environment.',
      'exp.intern.b4': 'Wrote a full internship report and a presentation documenting the findings.',
      'exp.intern.t1': 'Information Systems',
      'exp.intern.t2': 'Business Processes',
      'exp.intern.t3': 'Network Architecture',
      'exp.intern.t4': 'Technical Reporting',

      'proj.eyebrow': 'Portfolio / Showcase',
      'proj.title': 'Featured Engineering Projects',
      'proj.lead': 'Time-series forecasting, operations research, NLP, cloud optimization and computer vision systems.',
      'filter.all': 'All',
      'filter.data': 'Data & Forecasting',
      'filter.systems': 'AI Systems & OR',
      'filter.vision': 'Vision',
      'filter.status': 'Showing {shown} of {total} projects',
      'badge.personal': 'Personal Project',
      'badge.team': 'Team Project',
      'badge.done': 'Done',
      'badge.inProgress': 'In progress',
      'badge.planned': 'Planned',
      'status.verified': 'Implemented & verified',
      'status.partial': 'Partially implemented / Scope note',
      'proj.viewDetails': 'View Project Details',
      'proj.viewGithub': 'View on GitHub',
      'proj.codeSoon': 'Code coming soon',

      'satim.event': 'GDG DevFest Algiers 2026',
      'satim.metric': 'Test WAPE: 8.36% (+1h)',
      'satim.title': 'SATIM – Transaction Forecast',
      'satim.subtitle': 'GDG DevFest Algiers 2026 · Challenge 04 (FinTech)',
      'satim.desc': 'Multi-horizon payment volume forecasting (+1h, +24h, +168h) with calibrated P10–P90 uncertainty bands, peak alerts, anomaly clustering, and TreeSHAP explainability across 5 banks and 5 channels.',
      'satim.roleLabel': 'My Contribution',
      'satim.roleVal': 'Data Engineering & Machine Learning',
      'satim.scopeLabel': 'Dataset & Models',
      'satim.scopeVal': '772k rows · 31 LightGBM + CQR',
      'satim.previewTag': '25 series · Sep–Oct Test',
      'satim.chartPreview': 'Quantile forecast band (P10–P90) & peak detection',
      'satim.previewFoot': '5 banks × 5 channels',

      'ped.award': 'Top 3 · BiTHack 2.0',
      'ped.metric': 'OR-Tools CP-SAT',
      'ped.title': 'Engineers Pédagogique (PUI R2)',
      'ped.subtitle': 'BiTHack 2.0 / PUI Hackathon · Top 3 Finalist',
      'ped.desc': 'Role-based university pedagogical platform integrating Google OR-Tools timetable optimization, server-enforced conflict checks, 20-second rotating QR attendance, justification workflows, and a tool-calling AI assistant.',
      'ped.roleLabel': 'My Contribution',
      'ped.roleVal': 'MVP · Timetable & OR Solver',
      'ped.scopeLabel': 'Platform Scope',
      'ped.scopeVal': '5 RBAC Roles · EN / FR / AR',
      'ped.previewTag': 'Top 3 · BiTHack 2.0',
      'ped.r1': 'Student',
      'ped.r2': 'Teacher',
      'ped.r3': 'N1 Dept.',
      'ped.r4': 'N2 Dean',
      'ped.r5': 'N3 Rectorate',
      'ped.flow1': 'UNASSIGNED → OR-Tools CP-SAT',
      'ped.flow2': 'Room, Teacher & Cohort Checks',
      'ped.flow3': 'QR Attendance · Lexical RAG AI',
      'ped.previewOrg': 'UBMA · PROGRES Read-Only',
      'ped.previewFoot': 'Architecture & OR pipeline',

      'p1.metric': 'Metric: Macro F1-Score',
      'p1.title': 'Customer Complaint Classification — Algérie Télécom',
      'p1.subtitle': 'Built from the Hackathon FORSA tic challenge brief',
      'p1.desc': 'AI system that classifies customer complaints written in Algerian dialect (Darija) from two sources, social media comments and call-center tickets, to detect topics and help support teams prioritize critical cases.',
      'p1.s1Title': 'Social Media Comments',
      'p1.s1Val': '~30,000 comments · 9 classes',
      'p1.s2Title': 'Call-Center Tickets',
      'p1.s2Val': 'structured data · 6 classes',
      'p1.previewHeader': 'classification-preview',
      'p1.previewTag': 'Darija NLP',
      'p1.matrixLabel': 'Class confusion matrix (illustrative)',
      'p1.previewFoot': 'Darija & code-switching',
      'p1.noScores': 'no real scores shown',

      'p2.compute': 'AWS Compute',
      'p2.title': 'Dynamic Energy & Cloud Cost Optimizer',
      'p2.desc': 'Time-series forecasting engine (SARIMAX) that predicts cluster compute load and optimizes AWS Spot vs On-Demand allocation to minimize cloud costs, with a 24-hour provisioning schedule and an interactive dashboard.',
      'p2.highlightsTitle': 'Key Highlights',
      'p2.h1': 'Forecasts cluster-wide load, not a single instance',
      'p2.h2': 'Uses Spot price trends, user load and time features as exogenous inputs',
      'p2.h3': 'Decision engine outputs a 24h provisioning plan',
      'p2.previewHeader': 'forecast-preview',
      'p2.illustrative': 'Illustrative',
      'p2.chartLabel': 'Cluster compute load · 24h forecast',
      'p2.spot': 'Spot instances',
      'p2.ondemand': 'On-Demand buffer',
      'p2.noRealData': 'no real data shown',

      'p3.title': 'Fruit Quality Detection',
      'p3.desc': 'Image classification system that grades fruit as Good or Bad (6 fruits × 2 qualities) using transfer learning with MobileNetV2, with a FastAPI backend and a Next.js web interface.',
      'p3.previewHeader': 'Classification preview',
      'p3.illustrative': 'illustrative',
      'p3.good': 'GOOD',
      'p3.bad': 'BAD',

      'p4.title': 'Facial Emotion Detection',
      'p4.desc': 'Facial expression recognition that detects emotions such as happy, sad and angry.',
      'p4.previewHeader': 'Emotion classes',
      'p4.happy': 'Happy',
      'p4.sad': 'Sad',
      'p4.angry': 'Angry',
      'p4.more': 'More',
      'p4.cv': 'Computer Vision',
      'p4.dl': 'Deep Learning',
      'p4.detailsSoon': 'Details coming soon',

      'empty.title': 'No projects match this filter',
      'empty.desc': 'Reset the category filter to view all engineering projects.',
      'empty.reset': 'Show all projects',

      'contact.title': 'Interested in working together?',
      'contact.desc': "Open to internships, projects and collaborations in data science, machine learning and AI. Let's connect.",
      'contact.getInTouch': 'Get in Touch',
      'contact.copyEmail': 'Copy Email',
      'contact.linkedin': 'LinkedIn Profile',
      'contact.fallback': 'Contact links coming soon.',

      'detail.back': 'Back to projects',
      'detail.outline': 'Outline',
      'detail.ctaTitle': 'Want to discuss this project? Get in touch',
      'detail.ctaDesc': 'Open to technical discussions about data science, machine learning and collaboration opportunities.',
      'd.context': 'Operational context & purpose',
      'd.tools': 'Tools & frameworks',
      'd.eval': 'Evaluation',
      'd.arch': 'Engineering architecture',
      'step.01': 'STEP 01',
      'step.02': 'STEP 02',
      'step.03': 'STEP 03',
      'step.04': 'STEP 04',
      'step.05': 'STEP 05',

      'dsat.kicker': 'FinTech / Time-Series Forecasting & ML',
      'dsat.titleAccent': 'Transaction Forecast',
      'dsat.lead': 'Multi-horizon hourly electronic-payment forecasting (+1h, +24h, +168h), conformal uncertainty intervals, anomaly detection, and TreeSHAP explainability for Algerian interbank operations.',
      'dsat.m1': 'Role: Data Engineering & ML',
      'dsat.m2': '25 series (5 banks × 5 channels)',
      'dsat.m3': '31 LightGBM models + CQR',
      'dsat.tocOverview': 'Overview & my role',
      'dsat.tocMl': 'AI/ML pipeline',
      'dsat.tocVisuals': 'Analytical figures',
      'dsat.tocStatus': 'Implementation status',
      'dsat.contextTitle': 'Moving payment ops from reactive alerts to anticipation',
      'dsat.contextBody': 'Interbank payment switches experience sharp surges during holidays, Ramadan evenings, salary periods, and merchant campaigns, as well as sudden channel outages. Instead of reacting after bottlenecks appear, this platform forecasts hourly transaction volumes 1 hour, 24 hours, and 7 days ahead across 5 banks and 5 channels (GAB, MOBILE, ECOMMERCE, TPE, GUICHET), detects unexpected deviations, and surfaces interpretable peak drivers.',
      'dsat.roleTitle': 'Data Engineering & Machine Learning',
      'dsat.roleBody': 'Within our 4-member DevFest Algiers 2026 team, I owned the data engineering and machine learning workstream: auditing 772,826 raw hourly rows (deduplicating to 772,440 rows across 16,056 hours and masking 114 outage episodes), engineering horizon-safe lag and event features, benchmarking LightGBM against XGBoost/CatBoost/baselines, calibrating Conformalized Quantile Regression (CQR) bounds, and validating peak detection and TreeSHAP explanations.',
      'dsat.a1Tag': 'Research & Artifacts',
      'dsat.a1Title': 'Notebooks 01 & 02',
      'dsat.a1Desc': 'Quality audit, event counterfactuals, 31 LightGBM .txt models & CQR manifest.json',
      'dsat.a2Title': 'Forecasting Engine (live_api)',
      'dsat.a2Desc': 'Serves P10/P50/P90 forecasts, peak alerts, anomaly clustering, TreeSHAP & what-if replay',
      'dsat.a3Title': 'Operations Web App',
      'dsat.a3Desc': 'Role-scoped dashboards, Ops Wall, Stress Map, Event Calendar, Morning Brief & Simulator',
      'dsat.a4Title': 'RLS & Audit Database',
      'dsat.a4Desc': '7 tables with Row-Level Security (satim_app), jose HS256 sessions & audit triggers',
      'dsat.a5Tag': 'External Integrations',
      'dsat.a5Title': 'AI Grid & Make.com Webhook',
      'dsat.a5Desc': 'Qwen3.8-27B natural-language event/what-if parsing + optional admin webhook dispatch',
      'dsat.s1Title': 'Data Audit & Outage Masking',
      'dsat.s1Desc': 'Deduplicated 772,826 to 772,440 hourly records; masked 114 outage episodes (388 bank-hours) as NaN so downtime never corrupts lag baselines.',
      'dsat.s2Title': '51 Horizon-Safe Features',
      'dsat.s2Desc': 'Built Algerian weekend (Fri/Sat) & Ramadan profiles, strictly horizon-safe lags, and as-of status-weighted calendar & declared event signals.',
      'dsat.s3Title': 'Quantile LightGBM + CQR',
      'dsat.s3Desc': 'Trained direct P10/P50/P90 models in log1p space across +1h/+24h/+168h with channel-wise CQR calibration and 9 binary peak classifiers.',
      'dsat.s4Title': 'TreeSHAP & Anomaly Clustering',
      'dsat.s4Desc': 'Grouped exact pred_contrib values into 8–9 human factors and clustered +1h band breaches into Network, Channel, or Bank incidents.',
      'dsat.fig1Title': 'Candidate Model Benchmark (Jul–Aug 2026 Validation)',
      'dsat.fig1Desc': 'LightGBM achieved the lowest validation WAPE across all horizons (8.67% at +1h, 10.59% at +24h, 10.69% at +168h), outperforming XGBoost, CatBoost, and seasonal baselines.',
      'dsat.fig2Title': 'Observed vs. Forecast Around Labeled Event Peak',
      'dsat.fig2Desc': 'Comparison of actual BNK_01 GAB hourly volume against +24h and +168h P50 forecasts, calibrated P10–P90 bands, and seasonal naive baseline.',
      'dsat.fig3Title': 'Peak Detection Precision, Recall & False-Alarm Rate',
      'dsat.fig3Desc': 'Sep–Oct 2026 test evaluation of expected (P50) and possible (P90) peak alerts, alongside the dedicated binary peak classifier (0.87% FAR at +1h).',
      'dsat.fig4Title': 'Global TreeSHAP Factor Importance by Horizon',
      'dsat.fig4Desc': 'Exact TreeSHAP attributions aggregated across 6,000 stratified test hours; all 5 explainability trust checks passed (additivity, parity, seed stability, perturbation, ablation).',
      'dsat.e1Cap': '+1h Test WAPE (vs 17.76% naive)',
      'dsat.e2Cap': '+24h Test WAPE (83.71% P10–P90 cov.)',
      'dsat.e3Cap': '+168h Test WAPE (83.18% P10–P90 cov.)',
      'dsat.e4Cap': '+1h Peak Window Hit Rate (13 windows)',
      'dsat.ch1Title': 'Strict horizon-safe lag construction',
      'dsat.ch1Desc': 'Prevented target leakage across +1h, +24h, and +168h direct models by enforcing every lag and rolling feature to be at least H hours old.',
      'dsat.ch2Title': 'Outage masking vs. baseline distortion',
      'dsat.ch2Desc': 'Masked 114 detected outage episodes as NaN rather than zero, preventing system crashes from dragging down counterfactual rolling baselines.',
      'dsat.ch3Title': 'Overlapping calendar & bank events',
      'dsat.ch3Desc': 'Measured 76% overlap between bank declarations and calendar events, validating multiplicative overlap handling and as-of status weighting.',
      'dsat.ch4Title': 'Calibrated interval coverage',
      'dsat.ch4Desc': 'Applied channel-wise Conformalized Quantile Regression (CQR) offsets on Jul–Aug validation residuals to hit 80.04%–83.71% test coverage.',
      'dsat.st1Title': 'Forecasting, CQR, Peak Alerts, Anomaly Detection & TreeSHAP',
      'dsat.st1Desc': 'End-to-end notebooks, 31 saved LightGBM boosters, FastAPI live_api (:8010), PostgreSQL 16 RLS isolation, and primary Next.js operational routes (/dashboard, /wall, /stress-map, /explainability, /brief, /alerts, /events, /simulator) are live-wired.',
      'dsat.st2Title': 'Secondary Web Chart Widgets & Standalone Phase 2 Backend',
      'dsat.st2Desc': 'Four secondary Recharts widgets (bank volume bar, event impact donut, alerts timeline area, hourly heatmap) fall back to hardcoded arrays in the UI, /api/ai and /api/recommendation omit withSession(), and a separate SQLite/PyTorch backend under 03_backend/app/ is unlinked from Docker Compose.',

      'dped.kicker': 'AI Systems / Operations Research & Full-Stack',
      'dped.lead': 'Top 3 finalist at BiTHack 2.0 / PUI Hackathon: a role-based university pedagogical platform featuring Google OR-Tools CP-SAT timetable optimization, 20-second QR attendance, and a tool-calling AI assistant.',
      'dped.m1': 'Role: MVP · Timetable & OR Model',
      'dped.m2': '5 RBAC Portals · EN / FR / AR',
      'dped.m3': '28 Active Prisma Models',
      'dped.tocOr': 'OR-Tools scheduling',
      'dped.tocFeatures': 'Platform modules',
      'dped.contextTitle': 'Digitizing the university pedagogical lifecycle',
      'dped.contextBody': 'Built for the 48-hour BiTHack 2.0 / PUI Hackathon (UBMA context), this platform replaces manual timetable spreadsheets, paper attendance sheets, and fragmented course sharing across five university roles (Student, Teacher, Department Head N1, Dean N2, Rectorate N3), while strictly preserving read-only national PROGRES grade boundaries.',
      'dped.roleTitle': 'MVP Owner · Timetable & OR Model',
      'dped.roleBody': 'I was responsible for the core MVP architecture, including the timetable scheduling module and the operations research constraint-programming model (Google OR-Tools CP-SAT) for automated conflict-free schedule generation, helping our team earn a Top 3 placement at BiTHack 2.0 / PUI Hackathon.',
      'dped.a1Title': 'Web App & ~50 API Routes',
      'dped.a1Desc': '5 RBAC portals (scrypt + HMAC cookie), EN/FR/AR i18n with RTL, PDF/Excel exports',
      'dped.a2Title': 'Relational Academic Store',
      'dped.a2Desc': '28 active PUI models (Sessions, Rooms, Attendance, Justifications, Exclusions, Resources)',
      'dped.a3Title': 'CP-SAT Timetable Solver (Host)',
      'dped.a3Desc': 'Solves UNASSIGNED sessions via /api/sessions/generate (runs on host outside Docker Compose)',
      'dped.a4Title': 'PROGRES Mock & AI Assistant',
      'dped.a4Desc': 'Read-only grade/sync proxy + 16 RBAC-gated LLM tools & lexical RAG over docs/university/',
      'dped.or1Title': 'Schedule & Slot Setup',
      'dped.or1Desc': 'N1 configures NORMAL, RAMADAN, or EXAM slots; N2 manages room capacities, maintenance flags, and department attributions.',
      'dped.or2Title': 'CP-SAT Hard Constraints',
      'dped.or2Desc': 'Enforces room types (CM→AMPHI, TD→SMALL, TP→LAB), capacity ≥ group size, and zero teacher, room, group, or cohort CM overlaps.',
      'dped.or3Title': 'Soft Optimization Goals',
      'dped.or3Desc': 'Optimizes morning session preferences, penalizes >2 daily sessions per group, and minimizes schedule gaps.',
      'dped.or4Title': 'Draft, Publish & Export',
      'dped.or4Desc': 'Saves DRAFT slots in a Prisma transaction; N1 publishes with RG-16 edit reasons and exports Arabic-safe A4 PDFs.',
      'dped.f1Title': 'M2 QR Attendance & RG-14',
      'dped.f1Desc': '20-second rotating QR tokens, 3s live teacher polling, camera scanning (html5-qrcode), 15-minute teacher-absence detection, and makeup (rattrapage) approvals.',
      'dped.f2Title': 'Justifications, Exclusions & M3',
      'dped.f2Desc': '3-working-day justification uploads (Fri/Sat excluded), automated 5/6-absence exclusion escalation to N2/N3, and group-scoped versioned course resources.',
      'dped.f3Title': 'RBAC AI Assistant & Lexical RAG',
      'dped.f3Desc': 'OpenRouter/Gemini assistant executing up to 4 tool-calling rounds over 16 read-only role-filtered tools plus heading-chunked lexical search on university rules.',
      'dped.ch1Title': 'Cohort-wide CM collision modeling',
      'dped.ch1Desc': 'Prevented promotion-wide lectures (CM) from overlapping with any TD/TP session of groups sharing the same academic year and specialty.',
      'dped.ch2Title': 'Anti-fraud QR & server conflict guards',
      'dped.ch2Desc': 'Combined 20-second token expiry, Africa/Algiers attendance windows, and strict HTTP 403/409 checks on group membership and room collisions.',
      'dped.ch3Title': 'Arabic RTL & PDF glyph shaping',
      'dped.ch3Desc': 'Integrated NotoSansArabic-Regular.ttf with @pdf-lib/fontkit and custom shaping so exported timetables and attendance sheets render Arabic cleanly.',
      'dped.ch4Title': 'Prompt-injection-safe tool calling',
      'dped.ch4Desc': 'Removed user ID parameters from LLM tool schemas and injected verified PostgreSQL session identity server-side before every tool execution.',
      'dped.st1Title': 'Timetabling, Conflict Detection, 5 RBAC Portals, QR Attendance & AI Assistant',
      'dped.st1Desc': 'Verified end-to-end across Next.js 16 routes, Prisma PostgreSQL schema, scrypt + HMAC auth, HTTP 409 conflict checks, RG-14 rattrapages, justifications, exclusions, M3 resources, PROGRES read-only sync, and lexical RAG assistant.',
      'dped.st2Title': 'OR-Tools Solver Deployment, Entity CRUD & Email Delivery',
      'dped.st2Desc': 'scheduler/main.py works via /api/sessions/generate but is not included in docker-compose.yml (requires running on host :5001); /api/suggest is an unused legacy endpoint; Groups/Modules/Teachers expose read-only GET + assignments; and email alerts persist to an in-app EmailOutbox table rather than an external SMTP server.',

      'd1.kicker': 'NLP / Customer Intelligence',
      'd1.brief': 'FORSA tic Hackathon Brief',
      'd1.titlePrefix': 'Customer Complaint Classification',
      'd1.titleAccent': 'Algérie Télécom',
      'd1.lead': 'Built from the Hackathon FORSA tic challenge brief: dialectal NLP and ticket classification for telecom customer support.',
      'd1.m1': 'Target: Macro F1-Score',
      'd1.m2': 'Language: Algerian Darija & code-switching',
      'd1.contextTitle': 'Large-scale telecom support, too much to read by hand',
      'd1.contextBody': 'Algérie Télécom receives thousands of customer messages every day through social media and its call center. The volume and the mix of dialects and languages make manual triage impossible. This project builds an automated machine learning and NLP approach to classify these complaints by nature, so support teams can route and prioritize them faster.',
      'd1.breakdown': 'Challenge breakdown',
      'd1.c1Tag': 'Unstructured NLP · 9 classes',
      'd1.c1Title': 'Challenge 1 — Social Media Comments',
      'd1.scopeLabel': 'Dataset scope:',
      'd1.c1Scope': 'about 30,000 comments from social media (Facebook, Twitter…).',
      'd1.langLabel': 'Language:',
      'd1.c1Lang': 'informal text, phonetic spelling, emojis and noisy dialectal slang.',
      'd1.c2Tag': 'Structured multi-attribute · 6 classes',
      'd1.c2Title': 'Challenge 2 — Call-Center Tickets',
      'd1.c2Scope': 'complaint tickets recorded by the call-center management system.',
      'd1.attrLabel': 'Key attributes:',
      'd1.c2Attr': 'service type, technology (ADSL / FTTH / 4G), processing department, location (Wilaya / ACTEL), technical vs commercial type.',
      'd1.approach': 'Engineering approach',
      'd1.s1Title': 'Data Cleaning & Preprocessing',
      'd1.s1Desc': 'Clean and normalize the text: Darija, Arabic script, French-Arabic mixes, noise and punctuation.',
      'd1.s2Title': 'Feature Engineering',
      'd1.s2Desc': 'Turn text and structured ticket fields into inputs the models can learn from.',
      'd1.s3Title': 'Model Training & Validation',
      'd1.s3Desc': 'Train and compare classification models for each of the two challenges.',
      'd1.s4Title': 'Inference & Evaluation',
      'd1.s4Desc': 'Predict the class of new complaints and evaluate with the Macro F1-Score.',
      'd1.challenges': 'Challenges & objectives',
      'd1.ch1Title': 'Algerian dialect (Darija)',
      'd1.ch1Desc': 'Non-standard spelling, written in Arabic script and in Latin letters (Arabizi).',
      'd1.ch2Title': 'Arabic-French code-switching',
      'd1.ch2Desc': 'Customers mix Arabic and French in the same sentence, including technical terms.',
      'd1.ch3Title': 'Noisy social text',
      'd1.ch3Desc': 'Short, informal comments with emojis, slang and irregular punctuation.',
      'd1.ch4Title': 'Prioritizing critical cases',
      'd1.ch4Desc': 'The challenge aims to help teams surface urgent complaints first.',
      'd1.evalBadge': 'Results coming soon',
      'd1.evalBody': 'Results will be added here soon.',

      'd2.kicker': 'Data / Cloud FinOps',
      'd2.titlePrefix': 'Dynamic Energy & Cloud Cost',
      'd2.titleAccent': 'Optimizer',
      'd2.lead': 'SARIMAX-based forecasting to optimize AWS Spot vs On-Demand allocation.',
      'd2.m1': 'Method: SARIMAX time-series',
      'd2.m2': 'Scope: AWS Auto Scaling Group (cluster level)',
      'd2.contextTitle': 'Cutting cloud compute cost with forecasting',
      'd2.contextBody': 'Cloud compute cost depends on how well capacity is matched to demand. This project forecasts cluster-wide compute load and uses it to decide, hour by hour, how much capacity to run on cheaper but interruptible Spot instances versus reliable On-Demand instances, in order to minimize total cost.',
      'd2.decisions': 'Key design decisions',
      'd2.kd1Title': 'Cluster-level view',
      'd2.kd1Desc': 'Metrics are aggregated across a whole AWS Auto Scaling Group instead of a single EC2 instance.',
      'd2.kd2Title': 'Exogenous features',
      'd2.kd2Desc': 'The forecasting model uses Spot price trends, active user load, hour of day and day of week.',
      'd2.kd3Title': '24-hour provisioning plan',
      'd2.kd3Desc': 'A decision engine turns the forecast into an hourly Spot / On-Demand schedule.',
      'd2.s1Title': 'Data Ingestion',
      'd2.s1Desc': 'Collect CloudWatch Auto Scaling Group metrics and EC2 Spot price history with boto3.',
      'd2.s2Title': 'Preprocessing',
      'd2.s2Desc': 'Clean and resample into an hourly pandas DataFrame, build calendar and exogenous features.',
      'd2.s3Title': 'SARIMAX Forecasting',
      'd2.s3Desc': 'Train a SARIMAX model with exogenous variables to forecast cluster load.',
      'd2.s4Title': 'Decision Engine & Dashboard',
      'd2.s4Desc': 'Generate the 24-hour provisioning schedule and display it in a Streamlit dashboard.',
      'd2.future': 'Where it could go',
      'd2.futureBody': 'Designed with a production mindset: the approach could evolve into a FinOps tool for cloud cost optimization.',
      'd2.status': 'Build status',
      'd2.statusBody': 'This project is under active development. Results and code will be added as each step is completed.',

      'd3.kicker': 'Vision / Deep Learning',
      'd3.teamBadge': 'Team Project · 6 members',
      'd3.lead': 'Image classification system that grades fruit as Good or Bad using transfer learning (MobileNetV2).',
      'd3.repo': 'View Team Repository on GitHub',
      'd3.m1': 'Model: MobileNetV2',
      'd3.m2': '12 classes (6 fruits × Good/Bad)',
      'd3.m3': '~14,800 images',
      'd3.contextBody': 'Sorting fruit by quality is slow, subjective and inconsistent between operators. FreshClass automates the grading from a single photo: the user uploads an image and gets a Good (1st choice) or Bad (2nd choice) result with a confidence score.',
      'd3.role': 'My role',
      'd3.roleTitle': 'Documentation Lead & Test Evaluation',
      'd3.roleDesc': 'in a team of 6: README, technical report, code documentation, final presentation, and model testing and evaluation.',
      'd3.roleMeta': 'Université Badji Mokhtar-Annaba · 8 weeks (Nov–Dec 2025) · Agile sprints with Jira and GitHub',
      'd3.dataset': 'Dataset',
      'd3.ds1': 'Kaggle Fruits 360',
      'd3.ds2': 'Roboflow Universe',
      'd3.ds3': 'Local smartphone photos',
      'fruit.apple': 'Apple',
      'fruit.banana': 'Banana',
      'fruit.guava': 'Guava',
      'fruit.lime': 'Lime',
      'fruit.orange': 'Orange',
      'fruit.pomegranate': 'Pomegranate',
      'd3.dsNote': 'About 14,800 images, balanced to roughly 1,200 per class, each fruit labelled Good or Bad.',
      'd3.s1Title': 'Data Collection & Cleaning',
      'd3.s1Desc': "Merge three sources, remove corrupted images, standardize labels, merge the ambiguous 'Mixed' class into Bad.",
      'd3.s2Desc': 'Resize to 128×128, normalize pixels to 0–1, one-hot encode labels, 70/15/15 train/validation/test split.',
      'd3.s3Title': 'Model Training',
      'd3.s3Desc': 'MobileNetV2 pre-trained on ImageNet with a custom dense classifier, trained with Adam and early stopping.',
      'd3.s4Desc': 'Per-class precision, recall and F1, plus a confusion matrix on the test set.',
      'd3.s5Title': 'Deployment',
      'd3.s5Desc': 'FastAPI REST service in Docker and a Next.js web interface to upload an image and see the result.',
      'd3.modelSel': 'Model selection',
      'd3.modelSelBody': 'Five architectures were compared: a custom CNN, VGG16, ResNet50, MobileNetV2 and EfficientNet-B0. MobileNetV2 was selected for its balance of accuracy, small size (about 3.5M parameters) and fast inference.',
      'd3.e1Val': '96.3%',
      'd3.e1Cap': 'Test accuracy (2,218 test images)',
      'd3.e2Cap': 'Classes',
      'd3.e3Val': '92–99%',
      'd3.e3Cap': 'F1-score range per class',
      'd3.evalNote': 'Most confusions are between Good and Bad of the same fruit, mainly oranges.',
      'd3.challenges': 'Challenges solved',
      'd3.ch1Title': 'Keras 2.x vs 3.x incompatibility',
      'd3.ch1Desc': 'The trained model failed to load in the backend. Solved by exporting the weights and rebuilding the architecture.',
      'd3.ch2Title': 'Class imbalance',
      'd3.ch2Desc': 'Rebalanced the dataset so each class has about 1,200 images.',
      'd3.ch3Title': "Ambiguous 'Mixed' class",
      'd3.ch3Desc': 'Merged into Bad after manual review, to match the 1st choice / 2nd choice need.',
      'd3.ch4Title': 'Corrupted images',
      'd3.ch4Desc': '47 files detected and removed.',
      'd3.next': 'Next steps',
      'd3.nextBody': 'More fruit categories, a mobile app, and real-time detection on a conveyor camera.',

      'route.notFoundTitle': 'Project not found',
      'route.notFoundDesc': 'The requested project case study does not exist or is not published yet.',

      'footer.rights': '. All rights reserved. Data Science Engineering.',
      'footer.top': 'Back to top ↑',
      'footer.expertise': 'Expertise',

      'toast.emailCopied': 'Email copied: {email}',
      'toast.emailUnavailable': 'Email address is not configured yet.',
      'toast.cvDownloading': 'Downloading CV (EN)...'
    },
    fr: {
      'person.brandName': 'Mohamed Saber TATA',
      'person.heroName': 'Mohamed Saber TATA',
      'person.heroLatin': '',
      'person.titleSuffix': 'Mohamed Saber TATA',
      'title.home': "Mohamed Saber TATA | Portfolio d'ingénieur en science des données",
      'meta.desc': 'Portfolio de Mohamed Saber TATA, étudiant ingénieur en science des données : projets de machine learning, NLP, vision par ordinateur et prévision de séries temporelles.',
      'skip.toMain': 'Aller au contenu principal',
      'aria.backToTop': 'Retour en haut',
      'aria.primaryNav': 'Principale',
      'aria.mobileNav': 'Mobile',
      'aria.language': 'Langue',
      'aria.themeToggle': 'Basculer le thème clair ou sombre',
      'aria.openMenu': 'Ouvrir le menu',
      'aria.closeMenu': 'Fermer le menu',
      'aria.workflow': 'Workflow de machine learning illustratif',
      'aria.expertise': 'Expertise',
      'aria.highlights': 'Points forts',
      'aria.technology': 'Technologie',
      'aria.filterProjects': 'Filtrer les projets',
      'aria.caseStudySections': "Sections de l'étude de cas",

      'header.role': 'INGÉNIEUR DATA SCIENCE',
      'nav.about': 'À propos',
      'nav.skills': 'Compétences',
      'nav.experience': 'Expérience',
      'nav.projects': 'Projets',
      'nav.contact': 'Contact',
      'nav.downloadCv': 'Télécharger le CV',

      'hero.badge': 'Portfolio / Machine Learning et science des données',
      'hero.subtitle': 'Ingénieur en science des données',
      'hero.desc': 'Transformer des données complexes en intelligence prédictive, en systèmes de machine learning et en solutions numériques à fort impact.',
      'hero.ctaProjects': 'Voir les projets',

      'workflow.topbar': "ml-workflow // vue d'ensemble",
      'workflow.illustrative': 'ILLUSTRATIF',
      'workflow.label': 'Workflow de machine learning',
      'workflow.heading': 'Des données brutes aux modèles opérationnels',
      'workflow.stage.data': 'Données',
      'workflow.stage.features': 'Variables',
      'workflow.stage.model': 'Modèle',
      'workflow.stage.evaluate': 'Évaluer',
      'workflow.chartLabel': "Progression de l'entraînement (illustratif)",
      'workflow.noRealData': 'aucune donnée réelle',

      'wf.data.title': 'Ingestion et nettoyage des données',
      'wf.data.desc': "Collecte, déduplication et normalisation de textes bruités, journaux temporels et jeux d'images multi-sources.",
      'wf.features.title': 'Ingénierie des variables et représentations',
      'wf.features.desc': 'Transformation du texte en darija, des signaux exogènes calendaires/Spot et des tenseurs images normalisés.',
      'wf.model.title': 'Entraînement et choix d’architecture',
      'wf.model.desc': "Entraînement et comparaison d'approches statistiques, machine learning classique et deep learning selon le besoin.",
      'wf.evaluate.title': 'Évaluation et déploiement',
      'wf.evaluate.desc': 'Validation selon la métrique adaptée (Macro F1, exactitude sur test, erreur de prévision) et exposition API ou tableau de bord.',

      'about.title': 'La science des données, de bout en bout',
      'about.copy': "Je suis étudiant en dernière année (5e année) du cycle ingénieur en science des données à l'Université Badji Mokhtar-Annaba, à Annaba (Algérie). Je travaille sur le machine learning, le NLP, la vision par ordinateur et le développement web, et j'aime mener un projet des données brutes jusqu'à un outil réellement utilisable, avec Python, TensorFlow, PyTorch et React.",

      'skills.ml.title': 'Machine Learning et IA',
      'skills.ml.desc': "Apprentissage supervisé et non supervisé, NLP, apprentissage par renforcement et prise de décision dans l'incertain.",
      'skills.da.title': 'Analyse de données',
      'skills.da.desc': "Nettoyage, prétraitement et ingénierie des variables pour des données tabulaires, textuelles et d'images.",
      'skills.dl.title': 'Deep Learning et vision',
      'skills.dl.desc': "Classification d'images et reconnaissance d'expressions faciales avec TensorFlow, PyTorch et des outils de vision par ordinateur.",
      'skills.pm.title': 'Modélisation prédictive',
      'skills.pm.desc': "Prévision de séries temporelles (SARIMAX), classification et modèles d'optimisation.",

      'stats.projects': 'Projets réalisés',
      'stats.degree': 'Diplôme attendu',
      'stats.year': 'Dernière année',
      'stats.field': 'Ing. science des données',
      'stats.cta': 'Voir mes travaux',
      'tech.heading': 'Écosystème technologique',

      'exp.eyebrow': 'Parcours professionnel et formation',
      'exp.title': 'Expérience et formation',
      'exp.lead': "Une chronologie de la spécialisation académique en science des données et de l'immersion professionnelle sur le terrain.",
      'exp.edu.badge': 'Formation',
      'exp.edu.title': 'Étudiant ingénieur en informatique (science des données)',
      'exp.edu.org': 'Université Badji Mokhtar-Annaba, Faculté de Technologie',
      'exp.edu.modulesLabel': 'Modules avancés :',
      'exp.edu.modules': "IA générative, vision par ordinateur, NLP, apprentissage par renforcement, gestion de l'incertitude.",
      'exp.intern.badge': 'Stage',
      'exp.intern.date': 'Mars – avr. 2026 · 7 jours ouvrables',
      'exp.intern.title': "Stagiaire en informatique et systèmes d'information",
      'exp.intern.org': "Port d'Annaba",
      'exp.location': 'Annaba, Algérie',
      'exp.intern.b1': "Analyse du système d'information du port et de son rôle dans les opérations.",
      'exp.intern.b2': 'Cartographie des principaux processus métier : gestion des navires, manutention des marchandises et conteneurs, facturation.',
      'exp.intern.b3': "Étude de l'architecture réseau et de l'infrastructure de l'environnement informatique.",
      'exp.intern.b4': "Rédaction d'un rapport de stage complet et d'une présentation des résultats.",
      'exp.intern.t1': "Systèmes d'information",
      'exp.intern.t2': 'Processus métier',
      'exp.intern.t3': 'Architecture réseau',
      'exp.intern.t4': 'Rédaction technique',

      'proj.eyebrow': 'Portfolio / Vitrine',
      'proj.title': 'Projets d’ingénierie en vedette',
      'proj.lead': 'Systèmes de prévision temporelle, recherche opérationnelle, NLP, optimisation cloud et vision par ordinateur.',
      'filter.all': 'Tous',
      'filter.data': 'Données & Prévision',
      'filter.systems': 'Systèmes IA & RO',
      'filter.vision': 'Vision',
      'filter.status': 'Affichage de {shown} sur {total} projets',
      'badge.personal': 'Projet personnel',
      'badge.team': "Projet d'équipe",
      'badge.done': 'Terminé',
      'badge.inProgress': 'En cours',
      'badge.planned': 'Prévu',
      'status.verified': 'Implémenté et vérifié',
      'status.partial': 'Partiellement implémenté / Précision',
      'proj.viewDetails': 'Voir les détails du projet',
      'proj.viewGithub': 'Voir sur GitHub',
      'proj.codeSoon': 'Code bientôt disponible',

      'satim.event': 'GDG DevFest Algiers 2026',
      'satim.metric': 'WAPE test : 8,36 % (+1 h)',
      'satim.title': 'SATIM – Prévision de transactions',
      'satim.subtitle': 'GDG DevFest Algiers 2026 · Challenge 04 (FinTech)',
      'satim.desc': "Prévision multi-horizons des volumes de paiements (+1 h, +24 h, +168 h) avec intervalles d'incertitude P10–P90 calibrés, alertes de pics, regroupement d'anomalies et explicabilité TreeSHAP sur 5 banques et 5 canaux.",
      'satim.roleLabel': 'Ma contribution',
      'satim.roleVal': 'Data Engineering & Machine Learning',
      'satim.scopeLabel': 'Données & Modèles',
      'satim.scopeVal': '772 k lignes · 31 LightGBM + CQR',
      'satim.previewTag': '25 séries · Test sept.–oct.',
      'satim.chartPreview': "Bande de prévision quantile (P10–P90) et détection de pics",
      'satim.previewFoot': '5 banques × 5 canaux',

      'ped.award': 'Top 3 · BiTHack 2.0',
      'ped.metric': 'OR-Tools CP-SAT',
      'ped.title': 'Engineers Pédagogique (PUI R2)',
      'ped.subtitle': 'BiTHack 2.0 / PUI Hackathon · Finaliste Top 3',
      'ped.desc': "Plateforme universitaire de gestion pédagogique intégrant l'optimisation des emplois du temps par Google OR-Tools, la détection serveur des conflits, l'appel par QR dynamique (20 s), les justifications et un assistant IA à appels d'outils.",
      'ped.roleLabel': 'Ma contribution',
      'ped.roleVal': 'MVP · Emploi du temps & Modèle RO',
      'ped.scopeLabel': 'Périmètre',
      'ped.scopeVal': '5 rôles RBAC · EN / FR / AR',
      'ped.previewTag': 'Top 3 · BiTHack 2.0',
      'ped.r1': 'Étudiant',
      'ped.r2': 'Enseignant',
      'ped.r3': 'N1 Dépt.',
      'ped.r4': 'N2 Doyen',
      'ped.r5': 'N3 Rectorat',
      'ped.flow1': 'NON ASSIGNÉ → OR-Tools CP-SAT',
      'ped.flow2': 'Contrôles salle, enseignant & promo',
      'ped.flow3': 'Appel QR · Assistant RAG lexical',
      'ped.previewOrg': 'UBMA · PROGRES en lecture seule',
      'ped.previewFoot': 'Architecture & pipeline RO',

      'p1.metric': 'Métrique : Macro F1-Score',
      'p1.title': 'Classification des réclamations clients — Algérie Télécom',
      'p1.subtitle': 'Réalisé à partir du cahier des charges du défi Hackathon FORSA tic',
      'p1.desc': "Système d'IA qui classe des réclamations clients rédigées en dialecte algérien (darija) provenant de deux sources, commentaires de réseaux sociaux et tickets de centre d'appel, pour détecter les sujets et aider les équipes de support à prioriser les cas critiques.",
      'p1.s1Title': 'Commentaires de réseaux sociaux',
      'p1.s1Val': '~30 000 commentaires · 9 classes',
      'p1.s2Title': "Tickets de centre d'appel",
      'p1.s2Val': 'données structurées · 6 classes',
      'p1.previewHeader': 'aperçu-classification',
      'p1.previewTag': 'NLP darija',
      'p1.matrixLabel': 'Matrice de confusion des classes (illustratif)',
      'p1.previewFoot': 'Darija et alternance de langues',
      'p1.noScores': 'aucun score réel affiché',

      'p2.compute': 'Calcul AWS',
      'p2.title': "Optimiseur dynamique d'énergie et de coûts cloud",
      'p2.desc': "Moteur de prévision de séries temporelles (SARIMAX) qui prédit la charge de calcul d'un cluster et optimise l'allocation AWS Spot / On-Demand pour minimiser les coûts cloud, avec un planning de provisionnement sur 24 heures et un tableau de bord interactif.",
      'p2.highlightsTitle': 'Points clés',
      'p2.h1': "Prévoit la charge de l'ensemble du cluster, pas d'une seule instance",
      'p2.h2': 'Utilise les tendances de prix Spot, la charge utilisateur et des variables temporelles comme entrées exogènes',
      'p2.h3': 'Le moteur de décision produit un plan de provisionnement sur 24 h',
      'p2.previewHeader': 'aperçu-prévision',
      'p2.illustrative': 'Illustratif',
      'p2.chartLabel': 'Charge de calcul du cluster · prévision sur 24 h',
      'p2.spot': 'Instances Spot',
      'p2.ondemand': 'Réserve On-Demand',
      'p2.noRealData': 'aucune donnée réelle affichée',

      'p3.title': 'Détection de la qualité des fruits',
      'p3.desc': "Système de classification d'images qui évalue les fruits comme Bons ou Mauvais (6 fruits × 2 qualités) par transfert d'apprentissage avec MobileNetV2, avec un backend FastAPI et une interface web Next.js.",
      'p3.previewHeader': 'Aperçu de classification',
      'p3.illustrative': 'illustratif',
      'p3.good': 'BON',
      'p3.bad': 'MAUVAIS',

      'p4.title': 'Détection des émotions faciales',
      'p4.desc': "Reconnaissance d'expressions faciales qui détecte des émotions comme la joie, la tristesse et la colère.",
      'p4.previewHeader': "Classes d'émotions",
      'p4.happy': 'Joyeux',
      'p4.sad': 'Triste',
      'p4.angry': 'En colère',
      'p4.more': 'Autres',
      'p4.cv': 'Vision par ordinateur',
      'p4.dl': 'Deep Learning',
      'p4.detailsSoon': 'Détails bientôt disponibles',

      'empty.title': 'Aucun projet ne correspond à ce filtre',
      'empty.desc': "Réinitialisez le filtre pour afficher tous les projets d'ingénierie.",
      'empty.reset': 'Afficher tous les projets',

      'contact.title': 'Envie de travailler ensemble ?',
      'contact.desc': 'Ouvert aux stages, aux projets et aux collaborations en science des données, machine learning et IA. Échangeons.',
      'contact.getInTouch': 'Me contacter',
      'contact.copyEmail': "Copier l'e-mail",
      'contact.linkedin': 'Profil LinkedIn',
      'contact.fallback': 'Liens de contact bientôt disponibles.',

      'detail.back': 'Retour aux projets',
      'detail.outline': 'Plan',
      'detail.ctaTitle': "Envie d'échanger sur ce projet ? Contactez-moi",
      'detail.ctaDesc': 'Ouvert aux échanges techniques sur la science des données, le machine learning et les opportunités de collaboration.',
      'd.context': 'Contexte opérationnel et objectif',
      'd.tools': 'Outils et frameworks',
      'd.eval': 'Évaluation',
      'd.arch': "Architecture d'ingénierie",
      'step.01': 'ÉTAPE 01',
      'step.02': 'ÉTAPE 02',
      'step.03': 'ÉTAPE 03',
      'step.04': 'ÉTAPE 04',
      'step.05': 'ÉTAPE 05',

      'dsat.kicker': 'FinTech / Prévision temporelle & ML',
      'dsat.titleAccent': 'Prévision de transactions',
      'dsat.lead': "Prévision horaire multi-horizons des paiements électroniques (+1 h, +24 h, +168 h), intervalles d'incertitude conformes, détection d'anomalies et explicabilité TreeSHAP pour l'interbancarité algérienne.",
      'dsat.m1': 'Rôle : Data Engineering & ML',
      'dsat.m2': '25 séries (5 banques × 5 canaux)',
      'dsat.m3': '31 modèles LightGBM + CQR',
      'dsat.tocOverview': 'Aperçu et mon rôle',
      'dsat.tocMl': 'Pipeline IA / ML',
      'dsat.tocVisuals': 'Figures analytiques',
      'dsat.tocStatus': "État d'implémentation",
      'dsat.contextTitle': "Passer d'alertes réactives à l'anticipation des opérations monétiques",
      'dsat.contextBody': "Les réseaux monétiques subissent de forts pics lors des jours fériés, des soirées de Ramadan, des périodes de salaires et des campagnes commerciales, ainsi que des pannes soudaines de canaux. Plutôt que de réagir a posteriori, cette plateforme prévoit les volumes horaires à +1 h, +24 h et +7 jours sur 5 banques et 5 canaux (GAB, MOBILE, ECOMMERCE, TPE, GUICHET), détecte les écarts inattendus et explique les facteurs de pics.",
      'dsat.roleTitle': 'Data Engineering & Machine Learning',
      'dsat.roleBody': "Au sein de notre équipe de 4 personnes au DevFest Algiers 2026, j'étais responsable du volet data engineering et machine learning : audit de 772 826 lignes horaires brutes (dédupliquées à 772 440 lignes sur 16 056 heures avec masquage de 114 épisodes de panne), ingénierie de variables décalées sans fuite temporelle et d'événements, benchmark LightGBM vs XGBoost/CatBoost/baselines, calibration CQR et validation de la détection de pics et de TreeSHAP.",
      'dsat.a1Tag': 'Recherche & Artefacts',
      'dsat.a1Title': 'Notebooks 01 & 02',
      'dsat.a1Desc': 'Audit qualité, contrefactuels événements, 31 modèles LightGBM .txt & manifest.json CQR',
      'dsat.a2Title': 'Moteur de prévision (live_api)',
      'dsat.a2Desc': 'Sert les prévisions P10/P50/P90, alertes de pics, clustering d’anomalies, TreeSHAP et simulation what-if',
      'dsat.a3Title': 'Application web opérationnelle',
      'dsat.a3Desc': 'Tableaux de bord par rôle, Ops Wall, Stress Map, calendrier des événements, brief matinal et simulateur',
      'dsat.a4Title': 'Base RLS et audit',
      'dsat.a4Desc': '7 tables avec Row-Level Security (satim_app), sessions jose HS256 et triggers d’audit',
      'dsat.a5Tag': 'Intégrations externes',
      'dsat.a5Title': 'AI Grid & Webhook Make.com',
      'dsat.a5Desc': "Analyse en langage naturel par Qwen3.8-27B (événements / what-if) + envoi webhook administrateur optionnel",
      'dsat.s1Title': 'Audit des données et masquage des pannes',
      'dsat.s1Desc': 'Déduplication de 772 826 à 772 440 lignes horaires ; masquage de 114 pannes (388 heures-banque) en NaN afin de préserver les baselines.',
      'dsat.s2Title': '51 variables sans fuite temporelle',
      'dsat.s2Desc': 'Profils week-end algérien (ven./sam.) et Ramadan, décalages strictement ≥ horizon, et signaux pondérés de calendrier et déclarations.',
      'dsat.s3Title': 'LightGBM quantile + CQR',
      'dsat.s3Desc': 'Modèles directs P10/P50/P90 en espace log1p à +1 h/+24 h/+168 h avec calibration CQR par canal et 9 classifieurs binaires de pics.',
      'dsat.s4Title': 'TreeSHAP et regroupement d’anomalies',
      'dsat.s4Desc': 'Agrégation exacte des valeurs pred_contrib en 8–9 facteurs lisibles et regroupement des déviations +1 h par réseau, canal ou banque.',
      'dsat.fig1Title': 'Comparaison des modèles candidats (validation juil.–août 2026)',
      'dsat.fig1Desc': 'LightGBM obtient le WAPE de validation le plus bas à chaque horizon (8,67 % à +1 h, 10,59 % à +24 h, 10,69 % à +168 h), devant XGBoost, CatBoost et les baselines saisonnières.',
      'dsat.fig2Title': 'Observé vs prévu autour d’un pic d’événement étiqueté',
      'dsat.fig2Desc': 'Comparaison du volume horaire réel BNK_01 GAB aux prévisions P50 à +24 h et +168 h, aux bandes calibrées P10–P90 et au naïf saisonnier.',
      'dsat.fig3Title': 'Précision, rappel et taux de fausses alertes des pics',
      'dsat.fig3Desc': 'Évaluation sur le jeu de test sept.–oct. 2026 des alertes attendues (P50) et possibles (P90), ainsi que du classifieur dédié (0,87 % de fausses alertes à +1 h).',
      'dsat.fig4Title': 'Importance globale TreeSHAP des facteurs par horizon',
      'dsat.fig4Desc': 'Attributions TreeSHAP exactes agrégées sur 6 000 heures de test stratifiées ; 5/5 vérifications de fiabilité validées (additivité, parité, stabilité des graines, perturbation, ablation).',
      'dsat.e1Cap': 'WAPE test +1 h (vs 17,76 % naïf)',
      'dsat.e2Cap': 'WAPE test +24 h (couv. P10–P90 83,71 %)',
      'dsat.e3Cap': 'WAPE test +168 h (couv. P10–P90 83,18 %)',
      'dsat.e4Cap': 'Taux de détection des fenêtres de pic +1 h (13 fenêtres)',
      'dsat.ch1Title': 'Construction de variables décalées sans fuite',
      'dsat.ch1Desc': "Prévention de toute fuite de cible sur les modèles directs +1 h, +24 h et +168 h en imposant un recul minimal de H heures sur chaque lag et moyenne glissante.",
      'dsat.ch2Title': 'Masquage des pannes vs biais des baselines',
      'dsat.ch2Desc': "Masquage des 114 épisodes de panne en NaN plutôt qu'à zéro pour éviter que les interruptions ne faussent les baselines contrefactuelles.",
      'dsat.ch3Title': 'Chevauchement calendrier et déclarations',
      'dsat.ch3Desc': 'Mesure de 76 % de recouvrement entre déclarations bancaires et calendrier officiel, validant une combinaison multiplicative et pondérée par statut.',
      'dsat.ch4Title': 'Couverture calibrée des intervalles',
      'dsat.ch4Desc': "Application de décalages CQR par canal calibrés sur les résidus juil.–août pour atteindre 80,04 %–83,71 % de couverture sur le test.",
      'dsat.st1Title': 'Prévision, CQR, alertes de pics, anomalies et TreeSHAP',
      'dsat.st1Desc': 'Notebooks de bout en bout, 31 boosters LightGBM sauvegardés, FastAPI live_api (:8010), isolation PostgreSQL 16 RLS et vues Next.js principales (/dashboard, /wall, /stress-map, /explainability, /brief, /alerts, /events, /simulator) connectés en direct.',
      'dsat.st2Title': 'Graphiques secondaires et backend Phase 2 autonome',
      'dsat.st2Desc': "Quatre graphiques Recharts secondaires utilisent des tableaux statiques de démonstration par défaut dans l'interface, /api/ai et /api/recommendation omettent withSession(), et un backend SQLite/PyTorch séparé dans 03_backend/app/ n'est pas relié à Docker Compose.",

      'dped.kicker': 'Systèmes IA / Recherche opérationnelle & Full-Stack',
      'dped.lead': "Finaliste Top 3 au hackathon BiTHack 2.0 / PUI : plateforme universitaire multi-rôles intégrant l'optimisation d'emplois du temps sous Google OR-Tools CP-SAT, l'appel par QR dynamique de 20 s et un assistant IA à appels d'outils.",
      'dped.m1': 'Rôle : MVP · Emploi du temps & Modèle RO',
      'dped.m2': '5 portails RBAC · EN / FR / AR',
      'dped.m3': '28 modèles Prisma actifs',
      'dped.tocOr': 'Planification OR-Tools',
      'dped.tocFeatures': 'Modules de la plateforme',
      'dped.contextTitle': 'Numériser le cycle de vie pédagogique universitaire',
      'dped.contextBody': "Conçue lors des 48 heures du hackathon BiTHack 2.0 / PUI (contexte UBMA), cette plateforme remplace les tableurs manuels, les feuilles d'émargement papier et le partage dispersé de cours à travers cinq rôles universitaires (Étudiant, Enseignant, Chef de département N1, Doyen N2, Rectorat N3), tout en respectant la lecture seule des notes PROGRES.",
      'dped.roleTitle': 'Responsable MVP · Emploi du temps & Modèle RO',
      'dped.roleBody': "J'ai assuré la conception du MVP, notamment le module de gestion des emplois du temps et le modèle de recherche opérationnelle par programmation par contraintes (Google OR-Tools CP-SAT) pour la génération automatique sans conflits, contribuant au classement Top 3 au hackathon BiTHack 2.0 / PUI.",
      'dped.a1Title': 'Application web & ~50 routes API',
      'dped.a1Desc': '5 portails RBAC (scrypt + cookie HMAC), i18n EN/FR/AR avec RTL, exports PDF/Excel',
      'dped.a2Title': 'Base académique relationnelle',
      'dped.a2Desc': '28 modèles PUI actifs (Séances, Salles, Présences, Justifications, Exclusions, Ressources)',
      'dped.a3Title': 'Solveur CP-SAT (hôte)',
      'dped.a3Desc': 'Résout les séances UNASSIGNED via /api/sessions/generate (exécuté sur hôte hors Docker Compose)',
      'dped.a4Title': 'Mock PROGRES & Assistant IA',
      'dped.a4Desc': 'Proxy notes/synchro en lecture seule + 16 outils LLM filtrés par rôle et RAG lexical sur docs/university/',
      'dped.or1Title': 'Paramétrage des créneaux',
      'dped.or1Desc': 'N1 configure les modes NORMAL, RAMADAN ou EXAM ; N2 gère les capacités, la maintenance des salles et les attributions aux départements.',
      'dped.or2Title': 'Contraintes strictes CP-SAT',
      'dped.or2Desc': 'Impose les types de salles (CM→AMPHI, TD→SMALL, TP→LAB), capacité ≥ effectif du groupe et zéro chevauchement enseignant, salle, groupe ou promo CM.',
      'dped.or3Title': 'Objectifs d’optimisation souples',
      'dped.or3Desc': 'Favorise les créneaux du matin, pénalise >2 séances quotidiennes par groupe et minimise les créneaux creux.',
      'dped.or4Title': 'Brouillon, publication et export',
      'dped.or4Desc': 'Enregistre les séances DRAFT en transaction Prisma ; N1 publie avec motif RG-16 et exporte des PDF A4 compatibles arabe.',
      'dped.f1Title': 'Appel QR M2 & règle RG-14',
      'dped.f1Desc': 'Jetons QR rotatifs de 20 secondes, rafraîchissement live toutes les 3 s, scan caméra (html5-qrcode), détection d’absence enseignant à 15 min et rattrapages.',
      'dped.f2Title': 'Justifications, exclusions et M3',
      'dped.f2Desc': 'Dépôt de justificatifs sous 3 jours ouvrés (hors ven./sam.), escalade automatique d’exclusion à 5/6 absences vers N2/N3, et ressources versionnées par groupe.',
      'dped.f3Title': 'Assistant IA RBAC & RAG lexical',
      'dped.f3Desc': "Assistant OpenRouter/Gemini exécutant jusqu'à 4 cycles d'appels sur 16 outils en lecture seule filtrés par rôle + recherche lexicale par sections réglementaires.",
      'dped.ch1Title': 'Modélisation des collisions CM de promotion',
      'dped.ch1Desc': "Prévention de tout chevauchement entre les cours magistraux (CM) communs et les séances TD/TP des groupes partageant la même année et spécialité.",
      'dped.ch2Title': 'QR anti-fraude et garde-fous serveur',
      'dped.ch2Desc': "Combinaison d'expiration à 20 secondes, fenêtres horaires Africa/Algiers et contrôles HTTP 403/409 d'appartenance au groupe et de collision de salles.",
      'dped.ch3Title': 'RTL arabe et rendu PDF des glyphes',
      'dped.ch3Desc': 'Intégration de NotoSansArabic-Regular.ttf avec @pdf-lib/fontkit et mise en forme dédiée pour exporter proprement les emplois du temps et listes en arabe.',
      'dped.ch4Title': "Appels d'outils résistants à l'injection de prompt",
      'dped.ch4Desc': "Suppression des identifiants utilisateur dans les schémas d'outils LLM et injection côté serveur de l'identité issue de la session PostgreSQL.",
      'dped.st1Title': 'Emplois du temps, conflits, 5 portails RBAC, appel QR et assistant IA',
      'dped.st1Desc': 'Vérifiés de bout en bout sur les routes Next.js 16, le schéma Prisma PostgreSQL, auth scrypt + HMAC, contrôles 409, rattrapages RG-14, justifications, exclusions, ressources M3, synchro PROGRES en lecture seule et assistant RAG lexical.',
      'dped.st2Title': 'Déploiement du solveur OR-Tools, CRUD entités et envoi d’e-mails',
      'dped.st2Desc': "scheduler/main.py fonctionne via /api/sessions/generate mais n'est pas déclaré dans docker-compose.yml (port hôte 5001 requis) ; /api/suggest est un ancien endpoint inutilisé ; Groupes/Modules/Enseignants exposent uniquement GET + affectations ; et les e-mails sont stockés en base (EmailOutbox) sans serveur SMTP externe.",

      'd1.kicker': 'NLP / Intelligence client',
      'd1.brief': 'Cahier des charges Hackathon FORSA tic',
      'd1.titlePrefix': 'Classification des réclamations clients',
      'd1.titleAccent': 'Algérie Télécom',
      'd1.lead': 'Réalisé à partir du cahier des charges du Hackathon FORSA tic : NLP dialectal et classification de tickets pour le support client télécom.',
      'd1.m1': 'Objectif : Macro F1-Score',
      'd1.m2': 'Langue : darija algérien et alternance de langues',
      'd1.contextTitle': 'Un support télécom à grande échelle, trop volumineux pour être lu à la main',
      'd1.contextBody': "Algérie Télécom reçoit chaque jour des milliers de messages clients via les réseaux sociaux et son centre d'appel. Le volume et le mélange de dialectes et de langues rendent le tri manuel impossible. Ce projet construit une approche automatisée de machine learning et de NLP pour classer ces réclamations par nature, afin que les équipes de support puissent les orienter et les prioriser plus vite.",
      'd1.breakdown': 'Détail des défis',
      'd1.c1Tag': 'NLP non structuré · 9 classes',
      'd1.c1Title': 'Défi 1 — Commentaires de réseaux sociaux',
      'd1.scopeLabel': 'Périmètre des données :',
      'd1.c1Scope': 'environ 30 000 commentaires de réseaux sociaux (Facebook, Twitter…).',
      'd1.langLabel': 'Langue :',
      'd1.c1Lang': 'texte informel, orthographe phonétique, émojis et argot dialectal bruité.',
      'd1.c2Tag': 'Multi-attributs structurés · 6 classes',
      'd1.c2Title': "Défi 2 — Tickets de centre d'appel",
      'd1.c2Scope': "tickets de réclamation enregistrés par le système de gestion du centre d'appel.",
      'd1.attrLabel': 'Attributs clés :',
      'd1.c2Attr': 'type de service, technologie (ADSL / FTTH / 4G), département de traitement, localisation (wilaya / ACTEL), type technique ou commercial.',
      'd1.approach': "Démarche d'ingénierie",
      'd1.s1Title': 'Nettoyage et prétraitement des données',
      'd1.s1Desc': 'Nettoyage et normalisation du texte : darija, écriture arabe, mélanges français-arabe, bruit et ponctuation.',
      'd1.s2Title': 'Ingénierie des variables',
      'd1.s2Desc': 'Transformation du texte et des champs structurés des tickets en entrées exploitables par les modèles.',
      'd1.s3Title': 'Entraînement et validation des modèles',
      'd1.s3Desc': 'Entraînement et comparaison de modèles de classification pour chacun des deux défis.',
      'd1.s4Title': 'Inférence et évaluation',
      'd1.s4Desc': 'Prédiction de la classe de nouvelles réclamations et évaluation avec le Macro F1-Score.',
      'd1.challenges': 'Défis et objectifs',
      'd1.ch1Title': 'Dialecte algérien (darija)',
      'd1.ch1Desc': 'Orthographe non standardisée, écrite en alphabet arabe et en lettres latines (arabizi).',
      'd1.ch2Title': 'Alternance arabe-français',
      'd1.ch2Desc': "Les clients mélangent l'arabe et le français dans la même phrase, y compris pour les termes techniques.",
      'd1.ch3Title': 'Texte social bruité',
      'd1.ch3Desc': 'Commentaires courts et informels, avec émojis, argot et ponctuation irrégulière.',
      'd1.ch4Title': 'Priorisation des cas critiques',
      'd1.ch4Desc': 'Le défi vise à aider les équipes à faire remonter en premier les réclamations urgentes.',
      'd1.evalBadge': 'Résultats bientôt disponibles',
      'd1.evalBody': 'Les résultats seront ajoutés ici prochainement.',

      'd2.kicker': 'Données / FinOps cloud',
      'd2.titlePrefix': "Optimiseur dynamique d'énergie et de coûts cloud",
      'd2.titleAccent': '',
      'd2.lead': "Prévision basée sur SARIMAX pour optimiser l'allocation AWS Spot et On-Demand.",
      'd2.m1': 'Méthode : séries temporelles SARIMAX',
      'd2.m2': 'Périmètre : AWS Auto Scaling Group (niveau cluster)',
      'd2.contextTitle': 'Réduire le coût du calcul cloud grâce à la prévision',
      'd2.contextBody': "Le coût du calcul cloud dépend de l'adéquation entre la capacité et la demande. Ce projet prévoit la charge de calcul de l'ensemble du cluster et s'en sert pour décider, heure par heure, quelle part de la capacité faire tourner sur des instances Spot moins chères mais interruptibles, ou sur des instances On-Demand fiables, afin de minimiser le coût total.",
      'd2.decisions': 'Décisions de conception clés',
      'd2.kd1Title': 'Vue au niveau du cluster',
      'd2.kd1Desc': "Les métriques sont agrégées sur un Auto Scaling Group AWS entier plutôt que sur une seule instance EC2.",
      'd2.kd2Title': 'Variables exogènes',
      'd2.kd2Desc': "Le modèle de prévision utilise les tendances de prix Spot, la charge utilisateur active, l'heure et le jour de la semaine.",
      'd2.kd3Title': 'Plan de provisionnement sur 24 heures',
      'd2.kd3Desc': 'Un moteur de décision transforme la prévision en planning horaire Spot / On-Demand.',
      'd2.s1Title': 'Ingestion des données',
      'd2.s1Desc': "Collecte des métriques CloudWatch de l'Auto Scaling Group et de l'historique des prix EC2 Spot avec boto3.",
      'd2.s2Title': 'Prétraitement',
      'd2.s2Desc': 'Nettoyage et rééchantillonnage dans un DataFrame pandas horaire, construction des variables calendaires et exogènes.',
      'd2.s3Title': 'Prévision SARIMAX',
      'd2.s3Desc': "Entraînement d'un modèle SARIMAX avec variables exogènes pour prévoir la charge du cluster.",
      'd2.s4Title': 'Moteur de décision et tableau de bord',
      'd2.s4Desc': 'Génération du planning de provisionnement sur 24 heures et affichage dans un tableau de bord Streamlit.',
      'd2.future': "Pistes d'évolution",
      'd2.futureBody': "Conçu avec une logique de production : l'approche pourrait évoluer vers un outil FinOps d'optimisation des coûts cloud.",
      'd2.status': "État d'avancement",
      'd2.statusBody': "Ce projet est en cours de développement actif. Les résultats et le code seront ajoutés au fil de l'avancement de chaque étape.",

      'd3.kicker': 'Vision / Deep Learning',
      'd3.teamBadge': "Projet d'équipe · 6 membres",
      'd3.lead': "Système de classification d'images qui évalue les fruits comme Bons ou Mauvais par transfert d'apprentissage (MobileNetV2).",
      'd3.repo': "Voir le dépôt de l'équipe sur GitHub",
      'd3.m1': 'Modèle : MobileNetV2',
      'd3.m2': '12 classes (6 fruits × Bon/Mauvais)',
      'd3.m3': '~14 800 images',
      'd3.contextBody': "Le tri des fruits par qualité est lent, subjectif et incohérent d'un opérateur à l'autre. FreshClass automatise l'évaluation à partir d'une simple photo : l'utilisateur téléverse une image et obtient un résultat Bon (1er choix) ou Mauvais (2e choix) avec un score de confiance.",
      'd3.role': 'Mon rôle',
      'd3.roleTitle': "Responsable de la documentation et de l'évaluation des tests",
      'd3.roleDesc': "dans une équipe de 6 : README, rapport technique, documentation du code, présentation finale, et tests et évaluation du modèle.",
      'd3.roleMeta': 'Université Badji Mokhtar-Annaba · 8 semaines (nov.–déc. 2025) · Sprints agiles avec Jira et GitHub',
      'd3.dataset': 'Jeu de données',
      'd3.ds1': 'Kaggle Fruits 360',
      'd3.ds2': 'Roboflow Universe',
      'd3.ds3': 'Photos locales prises au smartphone',
      'fruit.apple': 'Pomme',
      'fruit.banana': 'Banane',
      'fruit.guava': 'Goyave',
      'fruit.lime': 'Citron vert',
      'fruit.orange': 'Orange',
      'fruit.pomegranate': 'Grenade',
      'd3.dsNote': 'Environ 14 800 images, équilibrées à environ 1 200 par classe, chaque fruit étant étiqueté Bon ou Mauvais.',
      'd3.s1Title': 'Collecte et nettoyage des données',
      'd3.s1Desc': 'Fusion de trois sources, suppression des images corrompues, standardisation des étiquettes, fusion de la classe ambiguë « Mixed » dans Mauvais.',
      'd3.s2Desc': "Redimensionnement en 128×128, normalisation des pixels entre 0 et 1, encodage one-hot des étiquettes, découpage 70/15/15 en entraînement/validation/test.",
      'd3.s3Title': 'Entraînement du modèle',
      'd3.s3Desc': 'MobileNetV2 pré-entraîné sur ImageNet avec un classifieur dense personnalisé, entraîné avec Adam et arrêt anticipé.',
      'd3.s4Desc': 'Précision, rappel et F1 par classe, plus une matrice de confusion sur le jeu de test.',
      'd3.s5Title': 'Déploiement',
      'd3.s5Desc': 'Service REST FastAPI dans Docker et interface web Next.js pour téléverser une image et voir le résultat.',
      'd3.modelSel': 'Choix du modèle',
      'd3.modelSelBody': "Cinq architectures ont été comparées : un CNN personnalisé, VGG16, ResNet50, MobileNetV2 et EfficientNet-B0. MobileNetV2 a été retenu pour son équilibre entre exactitude, petite taille (environ 3,5 M de paramètres) et inférence rapide.",
      'd3.e1Val': '96,3 %',
      'd3.e1Cap': 'Exactitude sur le jeu de test (2 218 images)',
      'd3.e2Cap': 'Classes',
      'd3.e3Val': '92–99 %',
      'd3.e3Cap': 'Plage de F1-score par classe',
      'd3.evalNote': 'La plupart des confusions concernent Bon et Mauvais pour un même fruit, principalement les oranges.',
      'd3.challenges': 'Défis résolus',
      'd3.ch1Title': 'Incompatibilité Keras 2.x / 3.x',
      'd3.ch1Desc': "Le modèle entraîné ne se chargeait pas dans le backend. Résolu en exportant les poids et en reconstruisant l'architecture.",
      'd3.ch2Title': 'Déséquilibre des classes',
      'd3.ch2Desc': 'Jeu de données rééquilibré pour avoir environ 1 200 images par classe.',
      'd3.ch3Title': 'Classe ambiguë « Mixed »',
      'd3.ch3Desc': 'Fusionnée dans Mauvais après revue manuelle, pour correspondre au besoin 1er choix / 2e choix.',
      'd3.ch4Title': 'Images corrompues',
      'd3.ch4Desc': '47 fichiers détectés et supprimés.',
      'd3.next': 'Prochaines étapes',
      'd3.nextBody': 'Plus de catégories de fruits, une application mobile et une détection en temps réel avec une caméra sur tapis roulant.',

      'route.notFoundTitle': 'Projet introuvable',
      'route.notFoundDesc': "L'étude de cas demandée n'existe pas ou n'est pas encore publiée.",

      'footer.rights': '. Tous droits réservés. Ingénierie en science des données.',
      'footer.top': 'Retour en haut ↑',
      'footer.expertise': 'Expertise',

      'toast.emailCopied': 'E-mail copié : {email}',
      'toast.emailUnavailable': "L'adresse e-mail n'est pas encore configurée.",
      'toast.cvDownloading': 'Téléchargement du CV (FR)...'
    },
    ar: {
      'person.brandName': 'محمد صابر طاطا · Mohamed Saber TATA',
      'person.heroName': 'محمد صابر طاطا',
      'person.heroLatin': 'Mohamed Saber TATA',
      'person.titleSuffix': 'محمد صابر طاطا (Mohamed Saber TATA)',
      'title.home': 'محمد صابر طاطا (Mohamed Saber TATA) | ملف أعمال مهندس علم البيانات',
      'meta.desc': 'ملف أعمال محمد صابر طاطا (Mohamed Saber TATA)، طالب مهندس في علم البيانات: مشاريع التعلم الآلي، معالجة اللغات الطبيعية، الرؤية الحاسوبية والتنبؤ بالسلاسل الزمنية.',
      'skip.toMain': 'الانتقال إلى المحتوى الرئيسي',
      'aria.backToTop': 'العودة إلى الأعلى',
      'aria.primaryNav': 'القائمة الرئيسية',
      'aria.mobileNav': 'قائمة الهاتف',
      'aria.language': 'اللغة',
      'aria.themeToggle': 'تبديل الوضع الفاتح أو الداكن',
      'aria.openMenu': 'فتح القائمة',
      'aria.closeMenu': 'إغلاق القائمة',
      'aria.workflow': 'مخطط توضيحي لمسار عمل التعلم الآلي',
      'aria.expertise': 'الخبرات',
      'aria.highlights': 'أبرز المؤشرات',
      'aria.technology': 'التقنيات',
      'aria.filterProjects': 'تصفية المشاريع',
      'aria.caseStudySections': 'أقسام دراسة الحالة',

      'header.role': 'مهندس علم البيانات',
      'nav.about': 'نبذة عني',
      'nav.skills': 'المهارات',
      'nav.experience': 'الخبرة',
      'nav.projects': 'المشاريع',
      'nav.contact': 'تواصل',
      'nav.downloadCv': 'تحميل السيرة الذاتية',

      'hero.badge': 'ملف الأعمال / التعلم الآلي وعلم البيانات',
      'hero.subtitle': 'مهندس علم البيانات',
      'hero.desc': 'تحويل البيانات المعقدة إلى ذكاء تنبؤي وأنظمة تعلم آلي وحلول رقمية عالية الأثر.',
      'hero.ctaProjects': 'استعراض المشاريع',

      'workflow.topbar': 'ml-workflow // نظرة عامة',
      'workflow.illustrative': 'توضيحي',
      'workflow.label': 'مسار عمل التعلم الآلي',
      'workflow.heading': 'من البيانات الخام إلى نماذج عملية',
      'workflow.stage.data': 'البيانات',
      'workflow.stage.features': 'الخصائص',
      'workflow.stage.model': 'النموذج',
      'workflow.stage.evaluate': 'التقييم',
      'workflow.chartLabel': 'تقدّم التدريب (توضيحي)',
      'workflow.noRealData': 'بدون بيانات حقيقية',

      'wf.data.title': 'استيعاب البيانات وتنظيفها',
      'wf.data.desc': 'جمع وتنقية وتوحيد النصوص المشوّشة وسجلات السلاسل الزمنية ومجموعات الصور متعددة المصادر.',
      'wf.features.title': 'هندسة الخصائص والتمثيلات',
      'wf.features.desc': 'تحويل النصوص بالدارجة والإشارات الزمنية الخارجية ومصفوفات الصور المطبّعة إلى مدخلات جاهزة للنماذج.',
      'wf.model.title': 'تدريب النماذج واختيار البنية',
      'wf.model.desc': 'تدريب ومقارنة النماذج الإحصائية والتعلم الآلي التقليدي والتعلم العميق بما يناسب كل مهمة.',
      'wf.evaluate.title': 'التقييم والنشر',
      'wf.evaluate.desc': 'التحقق باستخدام المقاييس المناسبة (Macro F1، دقة الاختبار، خطأ التنبؤ) وتقديم النموذج عبر واجهة برمجية أو لوحة تحكم.',

      'about.title': 'علم البيانات، من البداية إلى النهاية',
      'about.copy': 'أنا طالب في السنة الخامسة (السنة النهائية) في هندسة علم البيانات بجامعة باجي مختار عنابة، مقيم في عنابة بالجزائر. أعمل في مجالات التعلم الآلي ومعالجة اللغات الطبيعية والرؤية الحاسوبية وتطوير الويب، وأحرص على بناء المشاريع من البيانات الخام حتى تصبح تطبيقات عملية قابلة للاستخدام عبر Python وTensorFlow وPyTorch وReact.',

      'skills.ml.title': 'التعلم الآلي والذكاء الاصطناعي',
      'skills.ml.desc': 'التعلم الموجّه وغير الموجّه، معالجة اللغات الطبيعية، التعلم المعزز، واتخاذ القرار في ظل عدم اليقين.',
      'skills.da.title': 'تحليل البيانات',
      'skills.da.desc': 'تنظيف البيانات ومعالجتها المسبقة وهندسة الخصائص للبيانات الجدولية والنصية والصور.',
      'skills.dl.title': 'التعلم العميق والرؤية',
      'skills.dl.desc': 'تصنيف الصور والتعرف على تعابير الوجه باستخدام TensorFlow وPyTorch وأدوات الرؤية الحاسوبية.',
      'skills.pm.title': 'النمذجة التنبؤية',
      'skills.pm.desc': 'التنبؤ بالسلاسل الزمنية (SARIMAX) ونماذج التصنيف والتحسين الرياضي.',

      'stats.projects': 'مشاريع منجزة',
      'stats.degree': 'التخرج المتوقع',
      'stats.year': 'السنة النهائية',
      'stats.field': 'هندسة علم البيانات',
      'stats.cta': 'شاهد أعمالي',
      'tech.heading': 'المنظومة التقنية الأساسية',

      'exp.eyebrow': 'المسار المهني والخلفية الأكاديمية',
      'exp.title': 'الخبرة والتعليم',
      'exp.lead': 'تسلسل زمني للتخصص الأكاديمي في علم البيانات والاندماج المهني الميداني.',
      'exp.edu.badge': 'التعليم',
      'exp.edu.title': 'طالب مهندس في الإعلام الآلي (علم البيانات)',
      'exp.edu.org': 'جامعة باجي مختار عنابة، كلية التكنولوجيا',
      'exp.edu.modulesLabel': 'مقاييس متقدمة:',
      'exp.edu.modules': 'الذكاء الاصطناعي التوليدي، الرؤية الحاسوبية، معالجة اللغات الطبيعية، التعلم المعزز، إدارة عدم اليقين.',
      'exp.intern.badge': 'تدريب ميداني',
      'exp.intern.date': 'مارس – أبريل 2026 · 7 أيام عمل',
      'exp.intern.title': 'متدرب في تكنولوجيا المعلومات وأنظمة المعلومات',
      'exp.intern.org': 'ميناء عنابة',
      'exp.location': 'عنابة، الجزائر',
      'exp.intern.b1': 'تحليل نظام المعلومات الخاص بالميناء ودوره في دعم العمليات التشغيلية.',
      'exp.intern.b2': 'توثيق ورسم مسارات العمل الرئيسية: تسيير السفن، مناولة البضائع والحاويات، والفوترة.',
      'exp.intern.b3': 'دراسة بنية الشبكة والبنية التحتية لبيئة تكنولوجيا المعلومات.',
      'exp.intern.b4': 'إعداد تقرير تدريب شامل وعرض تقديمي يوثّق النتائج.',
      'exp.intern.t1': 'أنظمة المعلومات',
      'exp.intern.t2': 'إجراءات العمل',
      'exp.intern.t3': 'بنية الشبكات',
      'exp.intern.t4': 'التوثيق التقني',

      'proj.eyebrow': 'ملف الأعمال / المشاريع',
      'proj.title': 'أبرز المشاريع الهندسية',
      'proj.lead': 'أنظمة التنبؤ بالسلاسل الزمنية، بحوث العمليات، معالجة اللغات الطبيعية، تحسين السحابة والرؤية الحاسوبية.',
      'filter.all': 'الكل',
      'filter.data': 'البيانات والتنبؤ',
      'filter.systems': 'الذكاء الاصطناعي وبحوث العمليات',
      'filter.vision': 'الرؤية الحاسوبية',
      'filter.status': 'عرض {shown} من أصل {total} مشاريع',
      'badge.personal': 'مشروع شخصي',
      'badge.team': 'مشروع جماعي',
      'badge.done': 'مكتمل',
      'badge.inProgress': 'قيد التطوير',
      'badge.planned': 'مخطط',
      'status.verified': 'مُنفّذ ومُتحقق منه',
      'status.partial': 'مُنفّذ جزئياً / ملاحظة نطاق',
      'proj.viewDetails': 'عرض تفاصيل المشروع',
      'proj.viewGithub': 'عرض على GitHub',
      'proj.codeSoon': 'الكود قريباً',

      'satim.event': 'GDG DevFest Algiers 2026',
      'satim.metric': 'خطأ WAPE للاختبار: 8.36% (أفق 1 ساعة)',
      'satim.title': 'SATIM – التنبؤ بحجم المعاملات',
      'satim.subtitle': 'GDG DevFest Algiers 2026 · التحدي 04 (التكنولوجيا المالية)',
      'satim.desc': 'تنبؤ متعدد الآفاق (1 ساعة، 24 ساعة، 168 ساعة) بأحجام الدفع الإلكتروني مع مجالات عدم يقين معيّرة P10–P90، وتنبيهات الذروة، وتجميع الشذوذات، وتفسير TreeSHAP عبر 5 بنوك و5 قنوات.',
      'satim.roleLabel': 'مساهمتي',
      'satim.roleVal': 'هندسة البيانات والتعلم الآلي',
      'satim.scopeLabel': 'البيانات والنماذج',
      'satim.scopeVal': '772 ألف سجل · 31 نموذج LightGBM + CQR',
      'satim.previewTag': '25 سلسلة · اختبار سبتمبر–أكتوبر',
      'satim.chartPreview': 'نطاق التنبؤ الكمي (P10–P90) وكشف الذروات',
      'satim.previewFoot': '5 بنوك × 5 قنوات',

      'ped.award': 'أفضل 3 · BiTHack 2.0',
      'ped.metric': 'OR-Tools CP-SAT',
      'ped.title': 'Engineers Pédagogique (PUI R2)',
      'ped.subtitle': 'هاكاثون BiTHack 2.0 / PUI · ضمن أفضل 3 فرق',
      'ped.desc': 'منصة جامعية متعددة الأدوار تدمج تحسين جداول الحصص عبر Google OR-Tools، وكشف التعارضات على الخادم، والحضور برمز QR متجدد كل 20 ثانية، ومسار التبريرات، ومساعد ذكاء اصطناعي يستدعي الأدوات.',
      'ped.roleLabel': 'مساهمتي',
      'ped.roleVal': 'النموذج الأولي · الجداول وبحوث العمليات',
      'ped.scopeLabel': 'نطاق المنصة',
      'ped.scopeVal': '5 أدوار RBAC · EN / FR / AR',
      'ped.previewTag': 'أفضل 3 · BiTHack 2.0',
      'ped.r1': 'طالب',
      'ped.r2': 'أستاذ',
      'ped.r3': 'رئيس قسم N1',
      'ped.r4': 'عميد N2',
      'ped.r5': 'رئاسة الجامعة N3',
      'ped.flow1': 'غير معيّنة ← OR-Tools CP-SAT',
      'ped.flow2': 'فحص القاعات والأساتذة والأفواج',
      'ped.flow3': 'حضور QR · مساعد RAG معجمي',
      'ped.previewOrg': 'UBMA · نظام PROGRES (للقراءة فقط)',
      'ped.previewFoot': 'البنية ومسار التحسين الرياضي',

      'p1.metric': 'المقياس: Macro F1-Score',
      'p1.title': 'تصنيف شكاوى العملاء — اتصالات الجزائر',
      'p1.subtitle': 'مبني على دفتر شروط تحدي هاكاثون FORSA tic',
      'p1.desc': 'نظام ذكاء اصطناعي يصنف شكاوى العملاء المكتوبة باللهجة الجزائرية (الدارجة) من مصدرين، تعليقات شبكات التواصل وتذاكر مركز الاتصال، لتحديد المواضيع ومساعدة فرق الدعم على ترتيب أولويات الحالات الحرجة.',
      'p1.s1Title': 'تعليقات شبكات التواصل',
      'p1.s1Val': 'حوالي 30,000 تعليق · 9 فئات',
      'p1.s2Title': 'تذاكر مركز الاتصال',
      'p1.s2Val': 'بيانات مهيكلة · 6 فئات',
      'p1.previewHeader': 'معاينة التصنيف',
      'p1.previewTag': 'معالجة الدارجة (NLP)',
      'p1.matrixLabel': 'مصفوفة الارتباك للفئات (توضيحية)',
      'p1.previewFoot': 'الدارجة والتناوب اللغوي',
      'p1.noScores': 'لا تُعرض نتائج حقيقية',

      'p2.compute': 'حسابات AWS',
      'p2.title': 'محسن ديناميكي للطاقة وتكاليف السحابة',
      'p2.desc': 'محرك تنبؤ بالسلاسل الزمنية (SARIMAX) يتوقع حمل الحوسبة على مستوى العنقود ويحسّن التوزيع بين AWS Spot وOn-Demand لتقليل التكاليف، مع جدول تخصيص لـ 24 ساعة ولوحة تحكم تفاعلية.',
      'p2.highlightsTitle': 'أبرز النقاط',
      'p2.h1': 'يتنبأ بحمل العنقود كاملاً وليس خادماً واحداً فقط',
      'p2.h2': 'يستخدم اتجاهات أسعار Spot وحمل المستخدمين والخصائص الزمنية كمدخلات خارجية',
      'p2.h3': 'يُخرج محرك القرار خطة تخصيص لـ 24 ساعة',
      'p2.previewHeader': 'معاينة التنبؤ',
      'p2.illustrative': 'توضيحي',
      'p2.chartLabel': 'حمل حوسبة العنقود · توقع 24 ساعة',
      'p2.spot': 'نسخ Spot',
      'p2.ondemand': 'احتياطي On-Demand',
      'p2.noRealData': 'لا تُعرض بيانات حقيقية',

      'p3.title': 'كشف جودة الفواكه',
      'p3.desc': 'نظام تصنيف صور يقيّم جودة الفواكه كجيدة أو رديئة (6 فواكه × جودتان) عبر نقل التعلم باستخدام MobileNetV2، مع واجهة خلفية FastAPI وواجهة ويب Next.js.',
      'p3.previewHeader': 'معاينة التصنيف',
      'p3.illustrative': 'توضيحي',
      'p3.good': 'جيد',
      'p3.bad': 'رديء',

      'p4.title': 'كشف المشاعر من الوجه',
      'p4.desc': 'نظام للتعرف على تعابير الوجه يكتشف المشاعر مثل السعادة والحزن والغضب.',
      'p4.previewHeader': 'فئات المشاعر',
      'p4.happy': 'سعيد',
      'p4.sad': 'حزين',
      'p4.angry': 'غاضب',
      'p4.more': 'المزيد',
      'p4.cv': 'الرؤية الحاسوبية',
      'p4.dl': 'التعلم العميق',
      'p4.detailsSoon': 'التفاصيل قريباً',

      'empty.title': 'لا توجد مشاريع مطابقة لهذا الفلتر',
      'empty.desc': 'أعد ضبط فلتر الفئة لعرض جميع المشاريع الهندسية.',
      'empty.reset': 'عرض كل المشاريع',

      'contact.title': 'هل ترغب في العمل معاً؟',
      'contact.desc': 'منفتح على فرص التدريب والمشاريع والتعاون في علم البيانات والتعلم الآلي والذكاء الاصطناعي. لنتواصل.',
      'contact.getInTouch': 'تواصل معي',
      'contact.copyEmail': 'نسخ البريد',
      'contact.linkedin': 'ملف LinkedIn',
      'contact.fallback': 'روابط التواصل ستتوفر قريباً.',

      'detail.back': 'العودة إلى المشاريع',
      'detail.outline': 'المحتويات',
      'detail.ctaTitle': 'هل تود مناقشة هذا المشروع؟ تواصل معي',
      'detail.ctaDesc': 'منفتح على النقاشات التقنية حول علم البيانات والتعلم الآلي وفرص التعاون.',
      'd.context': 'السياق التشغيلي والهدف',
      'd.tools': 'الأدوات والأطر التقنية',
      'd.eval': 'التقييم والنتائج',
      'd.arch': 'البنية الهندسية',
      'step.01': 'الخطوة 01',
      'step.02': 'الخطوة 02',
      'step.03': 'الخطوة 03',
      'step.04': 'الخطوة 04',
      'step.05': 'الخطوة 05',

      'dsat.kicker': 'التكنولوجيا المالية / التنبؤ بالسلاسل الزمنية والتعلم الآلي',
      'dsat.titleAccent': 'التنبؤ بحجم المعاملات',
      'dsat.lead': 'التنبؤ الساعي متعدد الآفاق للمدفوعات الإلكترونية (1 ساعة، 24 ساعة، 168 ساعة)، مجالات عدم اليقين المعيّرة، كشف الشذوذات والتفسير عبر TreeSHAP لعمليات الدفع البينية.',
      'dsat.m1': 'الدور: هندسة البيانات والتعلم الآلي',
      'dsat.m2': '25 سلسلة (5 بنوك × 5 قنوات)',
      'dsat.m3': '31 نموذج LightGBM + CQR',
      'dsat.tocOverview': 'نظرة عامة ودوري',
      'dsat.tocMl': 'مسار الذكاء الاصطناعي وML',
      'dsat.tocVisuals': 'الرسوم التحليلية',
      'dsat.tocStatus': 'حالة التنفيذ',
      'dsat.contextTitle': 'الانتقال بعمليات الدفع من الإنذارات المتأخرة إلى الاستباق',
      'dsat.contextBody': 'تشهد شبكات الدفع الإلكتروني طفرات حادة خلال العطل وأمسيات رمضان وفترات الرواتب والحملات التجارية، إضافة إلى انقطاعات مفاجئة في القنوات. بدلاً من التفاعل بعد وقوع الاختناقات، يتنبأ النظام بأحجام المعاملات الساعية قبل ساعة و24 ساعة و7 أيام عبر 5 بنوك و5 قنوات (GAB، MOBILE، ECOMMERCE، TPE، GUICHET)، ويكتشف الانحرافات غير المتوقعة ويفسّر عوامل الذروة.',
      'dsat.roleTitle': 'هندسة البيانات والتعلم الآلي',
      'dsat.roleBody': 'ضمن فريقنا المكوّن من 4 أعضاء في DevFest Algiers 2026، تولّيت مسار هندسة البيانات والتعلم الآلي: تدقيق 772,826 سجلاً ساعياً خاماً (تنقيتها إلى 772,440 سجلاً عبر 16,056 ساعة ووسم 114 حادثة انقطاع)، بناء متغيرات التأخير والأحداث الخالية من التسرب الزمني، مقارنة LightGBM بنماذج XGBoost وCatBoost والخطوط المرجعية، معايرة حدود CQR، والتحقق من كشف الذروات وتفسيرات TreeSHAP.',
      'dsat.a1Tag': 'البحث والمخرجات',
      'dsat.a1Title': 'دفاتر العمل 01 و 02',
      'dsat.a1Desc': 'تدقيق الجودة، قياس أثر الأحداث، 31 نموذج LightGBM .txt وملف manifest.json المعيّر',
      'dsat.a2Title': 'محرك التنبؤ (live_api)',
      'dsat.a2Desc': 'يقدّم تنبؤات P10/P50/P90، تنبيهات الذروة، تجميع الشذوذات، TreeSHAP ومحاكاة السيناريوهات',
      'dsat.a3Title': 'تطبيق الويب التشغيلي',
      'dsat.a3Desc': 'لوحات تحكم حسب الدور، جدار العمليات، خريطة الضغط، تقويم الأحداث، الموجز الصباحي والمحاكي',
      'dsat.a4Title': 'قاعدة بيانات RLS والتدقيق',
      'dsat.a4Desc': '7 جداول مع عزل الصفوف RLS (satim_app)، جلسات jose HS256 ومشغلات التدقيق',
      'dsat.a5Tag': 'التكاملات الخارجية',
      'dsat.a5Title': 'AI Grid وMake.com Webhook',
      'dsat.a5Desc': 'تحليل لغوي عبر Qwen3.8-27B لاستخراج الأحداث والمحاكاة + إرسال اختياري عبر Webhook للمشرفين',
      'dsat.s1Title': 'تدقيق البيانات ووسم الانقطاعات',
      'dsat.s1Desc': 'إزالة التكرار من 772,826 إلى 772,440 سجلاً ساعياً ووسم 114 انقطاعاً (388 ساعة-بنك) بقيمة NaN حتى لا تشوّه خطوط الأساس.',
      'dsat.s2Title': '51 خاصية بدون تسرب زمني',
      'dsat.s2Desc': 'بناء أنماط عطلة نهاية الأسبوع الجزائرية (الجمعة/السبت) ورمضان، ومتأخرات أقدم من أفق التنبؤ، وإشارات الأحداث الموزونة.',
      'dsat.s3Title': 'LightGBM الكمي + CQR',
      'dsat.s3Desc': 'تدريب نماذج مباشرة P10/P50/P90 في فضاء log1p لآفاق 1 و24 و168 ساعة مع معايرة CQR لكل قناة و9 مصنفات ذروة ثنائية.',
      'dsat.s4Title': 'TreeSHAP وتجميع الشذوذات',
      'dsat.s4Desc': 'تجميع مساهمات pred_contrib الدقيقة في 8–9 عوامل مفهومة وتجميع خروقات نطاق أفق 1 ساعة على مستوى الشبكة أو القناة أو البنك.',
      'dsat.fig1Title': 'مقارنة النماذج المرشحة (التحقق يوليو–أغسطس 2026)',
      'dsat.fig1Desc': 'حقق LightGBM أدنى خطأ WAPE على التحقق في جميع الآفاق (8.67% لأفق 1 ساعة، 10.59% لـ 24 ساعة، 10.69% لـ 168 ساعة) متفوقاً على XGBoost وCatBoost.',
      'dsat.fig2Title': 'الفعلي مقابل المتوقع حول ذروة حدث موسوم',
      'dsat.fig2Desc': 'مقارنة الحجم الفعلي لقناة GAB في BNK_01 مع تنبؤات P50 لأفقَي 24 و168 ساعة ونطاق P10–P90 المعيّر والنموذج الموسمي المرجعي.',
      'dsat.fig3Title': 'دقة واسترجاع ومعدل الإنذارات الكاذبة للذروة',
      'dsat.fig3Desc': 'تقييم اختبار سبتمبر–أكتوبر 2026 لتنبيهات الذروة المتوقعة (P50) والمحتملة (P90) مع المصنف الثنائي (0.87% إنذارات كاذبة عند أفق 1 ساعة).',
      'dsat.fig4Title': 'الأهمية الشاملة لعوامل TreeSHAP حسب الأفق',
      'dsat.fig4Desc': 'تجميع مساهمات TreeSHAP الدقيقة عبر 6,000 ساعة اختبار طبقية؛ اجتازت جميع فحوصات الموثوقية الـ 5 بنجاح.',
      'dsat.e1Cap': 'خطأ WAPE للاختبار — أفق 1 ساعة (مقابل 17.76% للمرجعي)',
      'dsat.e2Cap': 'خطأ WAPE للاختبار — أفق 24 ساعة (تغطية 83.71%)',
      'dsat.e3Cap': 'خطأ WAPE للاختبار — أفق 168 ساعة (تغطية 83.18%)',
      'dsat.e4Cap': 'معدل إصابة نوافذ الذروة — أفق 1 ساعة (13 نافذة)',
      'dsat.ch1Title': 'منع التسرب الزمني في خصائص التأخير',
      'dsat.ch1Desc': 'حماية النماذج المباشرة (1 و24 و168 ساعة) بفرض أن تكون كل ميزة متأخرة أقدم من أفق التنبؤ H.',
      'dsat.ch2Title': 'وسم الانقطاعات بدل تشويه خطوط الأساس',
      'dsat.ch2Desc': 'تم وسم 114 حلقة انقطاع بقيمة NaN بدلاً من الصفر لتفادي انخفاض المتوسطات التاريخية بسبب الأعطال.',
      'dsat.ch3Title': 'تداخل التقويم وتصريحات البنوك',
      'dsat.ch3Desc': 'قياس تداخل بنسبة 76% بين تصريحات البنوك وأحداث التقويم والتحقق من الدمج الضربي والأوزان حسب حالة الاعتماد.',
      'dsat.ch4Title': 'معايرة تغطية مجالات عدم اليقين',
      'dsat.ch4Desc': 'تطبيق إزاحات CQR لكل قناة بناءً على بواقي يوليو–أغسطس لبلوغ تغطية اختبارية بين 80.04% و83.71%.',
      'dsat.st1Title': 'التنبؤ، CQR، تنبيهات الذروة، كشف الشذوذ وTreeSHAP',
      'dsat.st1Desc': 'دفاتر العمل، 31 نموذج LightGBM محفوظ، خادم live_api (:8010)، عزل PostgreSQL 16 RLS والشاشات التشغيلية الرئيسية في Next.js متصلة وتعمل فعلياً.',
      'dsat.st2Title': 'مخططات ويب ثانوية وخادم مرحلة ثانية مستقل',
      'dsat.st2Desc': 'تعتمد 4 مخططات Recharts ثانوية على مصفوفات ثابتة افتراضياً في الواجهة، كما يغفل مسارا /api/ai و/api/recommendation استدعاء withSession()، ويوجد خادم SQLite/PyTorch منفصل في 03_backend/app/ غير مربوط بـ Docker Compose.',

      'dped.kicker': 'أنظمة الذكاء الاصطناعي / بحوث العمليات والتطوير المتكامل',
      'dped.lead': 'ضمن أفضل 3 مشاريع في هاكاثون BiTHack 2.0 / PUI: منصة جامعية لإدارة البيداغوجيا تضم تحسين الجداول الزمنية بـ Google OR-Tools CP-SAT، الحضور برمز QR لمدة 20 ثانية ومساعد ذكاء اصطناعي.',
      'dped.m1': 'الدور: MVP · الجداول ونموذج بحوث العمليات',
      'dped.m2': '5 بوابات RBAC · EN / FR / AR',
      'dped.m3': '28 نموذج Prisma نشط',
      'dped.tocOr': 'جدولة OR-Tools',
      'dped.tocFeatures': 'وحدات المنصة',
      'dped.contextTitle': 'رقمنة دورة الحياة البيداغوجية الجامعية',
      'dped.contextBody': 'صُممت هذه المنصة خلال 48 ساعة في هاكاثون BiTHack 2.0 / PUI (بيئة جامعة عنابة UBMA) لاستبدال جداول البيانات اليدوية وأوراق الحضور الورقية وتشتت الموارد التعليمية عبر 5 أدوار جامعية (طالب، أستاذ، رئيس قسم N1، عميد N2، رئاسة الجامعة N3) مع الالتزام الصارم بقراءة نقاط نظام PROGRES فقط.',
      'dped.roleTitle': 'مسؤول MVP · وحدة الجداول ونموذج بحوث العمليات',
      'dped.roleBody': 'تولّيت مسؤولية النموذج الأولي للمشروع (MVP)، بما في ذلك وحدة إدارة جداول الحصص ونموذج بحوث العمليات بالبرمجة بالقيود (Google OR-Tools CP-SAT) لتوليد الجداول تلقائياً دون تعارضات، مما ساهم في تحقيق المركز ضمن أفضل 3 في هاكاثون BiTHack 2.0 / PUI.',
      'dped.a1Title': 'تطبيق ويب وحوالي 50 مسار API',
      'dped.a1Desc': '5 بوابات بصلاحيات RBAC (scrypt + كوكيز HMAC)، تعدد لغات EN/FR/AR مع RTL وتصدير PDF/Excel',
      'dped.a2Title': 'قاعدة بيانات أكاديمية علائقية',
      'dped.a2Desc': '28 نموذج PUI نشطاً (الحصص، القاعات، الحضور، التبريرات، الإقصاءات، الموارد)',
      'dped.a3Title': 'محرك CP-SAT للجداول (على المضيف)',
      'dped.a3Desc': 'يجدول الحصص غير المعيّنة (UNASSIGNED) عبر /api/sessions/generate (يعمل على المضيف خارج Docker Compose)',
      'dped.a4Title': 'محاكي PROGRES والمساعد الذكي',
      'dped.a4Desc': 'بوابة قراءة فقط للنقاط والمزامنة + 16 أداة LLM مقيّدة بالصلاحيات وبحث RAG معجمي في docs/university/',
      'dped.or1Title': 'إعداد الفترات والقاعات',
      'dped.or1Desc': 'يضبط رئيس القسم N1 أنماط NORMAL أو RAMADAN أو EXAM؛ ويدير العميد N2 سعة القاعات وحالة الصيانة وتوزيعها على الأقسام.',
      'dped.or2Title': 'القيود الصارمة في CP-SAT',
      'dped.or2Desc': 'يفرض توافق نوع القاعة (CM→AMPHI، TD→SMALL، TP→LAB) وسعتها مع حجم الفوج، ويمنع أي تعارض للأستاذ أو القاعة أو الفوج أو محاضرات الدفعة (CM).',
      'dped.or3Title': 'أهداف التحسين المرنة',
      'dped.or3Desc': 'يفضّل الفترات الصباحية، يفرض جزاءً عند تجاوز حصتين يومياً للفوج، ويقلل الفراغات الزمنية في الجدول.',
      'dped.or4Title': 'المسودة، النشر والتصدير',
      'dped.or4Desc': 'يحفظ الحصص كمسودات DRAFT ضمن معاملة Prisma، ثم ينشرها N1 مع إلزامية تعليل التعديلات RG-16 وتصدير PDF يدعم العربية.',
      'dped.f1Title': 'الحضور بـ QR (M2) وقاعدة RG-14',
      'dped.f1Desc': 'رموز QR تتجدد كل 20 ثانية، وتحديث حي كل 3 ثوانٍ، ومسح بالكاميرا (html5-qrcode)، ورصد غياب الأستاذ بعد 15 دقيقة وطلبات الحصص الاستدراكية (rattrapage).',
      'dped.f2Title': 'التبريرات، الإقصاءات والموارد M3',
      'dped.f2Desc': 'رفع التبريرات خلال 3 أيام عمل (باستثناء الجمعة/السبت)، تصعيد الإقصاء تلقائياً عند 5/6 غيابات، وموارد تعليمية مقيّدة بالفوج وبإصدارات.',
      'dped.f3Title': 'مساعد ذكي بالصلاحيات وRAG معجمي',
      'dped.f3Desc': 'مساعد عبر OpenRouter/Gemini ينفذ حتى 4 جولات استدعاء لـ 16 أداة قراءة فقط حسب الدور مع بحث معجمي في لوائح الجامعة.',
      'dped.ch1Title': 'نمذجة تعارض محاضرات الدفعة (CM)',
      'dped.ch1Desc': 'منع تداخل المحاضرات المشتركة للدفعة مع أي حصة TD أو TP لأفواج نفس السنة والتخصص.',
      'dped.ch2Title': 'حماية QR ومنع التضارب على الخادم',
      'dped.ch2Desc': 'الجمع بين انتهاء الرمز خلال 20 ثانية، نوافذ توقيت الجزائر، وفحوصات HTTP 403/409 الصارمة لانتماء الفوج وتوفر القاعات.',
      'dped.ch3Title': 'دعم RTL وتشكيل العربية في PDF',
      'dped.ch3Desc': 'دمج خط NotoSansArabic-Regular.ttf مع @pdf-lib/fontkit وتشكيل مخصص لطباعة الجداول وكشوف الحضور بالعربية بوضوح.',
      'dped.ch4Title': 'استدعاء أدوات محصّن ضد الحقن',
      'dped.ch4Desc': 'إزالة معرّفات المستخدمين من مخطط أدوات LLM وحقن هوية الجلسة الموثقة من PostgreSQL على الخادم قبل التنفيذ.',
      'dped.st1Title': 'الجدولة، كشف التعارضات، 5 بوابات RBAC، حضور QR والمساعد الذكي',
      'dped.st1Desc': 'متحقق منها عبر مسارات Next.js 16، مخطط Prisma، مصادقة scrypt + HMAC، فحوصات 409، تعويضات RG-14، التبريرات، الإقصاءات، موارد M3، مزامنة PROGRES ومساعد RAG المعجمي.',
      'dped.st2Title': 'نشر محرك OR-Tools، إدارة الكيانات، وإرسال البريد',
      'dped.st2Desc': 'يعمل scheduler/main.py عبر /api/sessions/generate لكنه غير مدرج في docker-compose.yml (يتطلب تشغيله محلياً على المنفذ 5001)؛ مسار /api/suggest قديم غير مستخدم؛ المجموعات والمقاييس والأساتذة للقراءة فقط (GET) مع التعيينات؛ والتنبيهات تُحفظ في جدول EmailOutbox دون خادم SMTP خارجي.',

      'd1.kicker': 'معالجة اللغات الطبيعية / ذكاء العملاء',
      'd1.brief': 'دفتر شروط هاكاثون FORSA tic',
      'd1.titlePrefix': 'تصنيف شكاوى العملاء',
      'd1.titleAccent': 'اتصالات الجزائر',
      'd1.lead': 'مبني على تحدي هاكاثون FORSA tic: معالجة اللغة الطبيعية بالدارجة وتصنيف تذاكر دعم عملاء الاتصالات.',
      'd1.m1': 'المعيار المستهدف: Macro F1-Score',
      'd1.m2': 'اللغة: الدارجة الجزائرية والتناوب اللغوي',
      'd1.contextTitle': 'دعم عملاء واسع النطاق يتعذر فرزه يدوياً',
      'd1.contextBody': 'تتلقى اتصالات الجزائر آلاف الرسائل يومياً عبر شبكات التواصل الاجتماعي ومركز الاتصال. يجعل الحجم وتداخل اللهجات واللغات الفرز اليدوي غير ممكن. يبني هذا المشروع مقاربة آلية بالتعلم الآلي وNLP لتصنيف الشكاوى حسب طبيعتها لتسريع توجيهها وترتيب أولوياتها.',
      'd1.breakdown': 'تقسيم التحدي',
      'd1.c1Tag': 'NLP غير مهيكل · 9 فئات',
      'd1.c1Title': 'التحدي 1 — تعليقات شبكات التواصل',
      'd1.scopeLabel': 'نطاق البيانات:',
      'd1.c1Scope': 'حوالي 30,000 تعليق من شبكات التواصل (فيسبوك، تويتر...).',
      'd1.langLabel': 'اللغة:',
      'd1.c1Lang': 'نصوص غير رسمية، تهجئة صوتية، رموز تعبيرية وعبارات دارجة مشوّشة.',
      'd1.c2Tag': 'بيانات مهيكلة متعددة الخصائص · 6 فئات',
      'd1.c2Title': 'التحدي 2 — تذاكر مركز الاتصال',
      'd1.c2Scope': 'تذاكر الشكاوى المسجلة في نظام تسيير مركز الاتصال.',
      'd1.attrLabel': 'الخصائص الرئيسية:',
      'd1.c2Attr': 'نوع الخدمة، التقنية (ADSL / FTTH / 4G)، مصلحة المعالجة، الموقع (الولاية / الوكالة)، والطبيعة التقنية أو التجارية.',
      'd1.approach': 'المقاربة الهندسية',
      'd1.s1Title': 'تنظيف البيانات ومعالجتها',
      'd1.s1Desc': 'تنظيف النصوص وتوحيدها: الدارجة، الحروف العربية، المزيج الفرنسي-العربي، الضوضاء وعلامات الترقيم.',
      'd1.s2Title': 'هندسة الخصائص',
      'd1.s2Desc': 'تحويل النصوص وحقول التذاكر المهيكلة إلى مدخلات قابلة للتعلم من طرف النماذج.',
      'd1.s3Title': 'تدريب النماذج والتحقق',
      'd1.s3Desc': 'تدريب ومقارنة نماذج التصنيف لكل من التحديين.',
      'd1.s4Title': 'الاستدلال والتقييم',
      'd1.s4Desc': 'توقع فئة الشكاوى الجديدة وتقييم الأداء بمقياس Macro F1-Score.',
      'd1.challenges': 'التحديات والأهداف',
      'd1.ch1Title': 'اللهجة الجزائرية (الدارجة)',
      'd1.ch1Desc': 'تهجئة غير قياسية تُكتب بالحروف العربية وبالحروف اللاتينية (العربيزي).',
      'd1.ch2Title': 'التناوب اللغوي عربي-فرنسي',
      'd1.ch2Desc': 'يمزج العملاء العربية والفرنسية في الجملة نفسها، بما في ذلك المصطلحات التقنية.',
      'd1.ch3Title': 'نصوص شبكات التواصل المشوّشة',
      'd1.ch3Desc': 'تعليقات قصيرة وغير رسمية تتضمن رموزاً تعبيرية وعبارات عامية وترقيماً غير منتظم.',
      'd1.ch4Title': 'أولوية الحالات الحرجة',
      'd1.ch4Desc': 'يهدف التحدي لمساعدة الفرق على إبراز الشكاوى المستعجلة أولاً.',
      'd1.evalBadge': 'النتائج ستُضاف قريباً',
      'd1.evalBody': 'ستُضاف النتائج هنا قريباً.',

      'd2.kicker': 'البيانات / تحسين تكاليف السحابة',
      'd2.titlePrefix': 'محسن ديناميكي للطاقة وتكاليف',
      'd2.titleAccent': 'السحابة',
      'd2.lead': 'تنبؤ بالسلاسل الزمنية باستخدام SARIMAX لتحسين التوزيع بين AWS Spot وOn-Demand.',
      'd2.m1': 'المنهجية: سلاسل زمنية SARIMAX',
      'd2.m2': 'النطاق: AWS Auto Scaling Group (مستوى العنقود)',
      'd2.contextTitle': 'خفض تكلفة الحوسبة السحابية عبر التنبؤ',
      'd2.contextBody': 'تعتمد تكلفة الحوسبة السحابية على مدى توافق السعة مع الطلب. يتنبأ هذا المشروع بحمل العنقود كاملاً ويستخدمه لتحديد حصة السعة كل ساعة بين نسخ Spot الأرخص والقابلة للمقاطعة ونسخ On-Demand الموثوقة لتقليل التكلفة الإجمالية.',
      'd2.decisions': 'قرارات التصميم الرئيسية',
      'd2.kd1Title': 'نظرة على مستوى العنقود',
      'd2.kd1Desc': 'تُجمّع المقاييس عبر كامل مجموعة التوسع التلقائي في AWS بدلاً من خادم EC2 واحد.',
      'd2.kd2Title': 'المتغيرات الخارجية',
      'd2.kd2Desc': 'يستعين نموذج التنبؤ باتجاهات أسعار Spot وحمل المستخدمين النشطين والساعة واليوم.',
      'd2.kd3Title': 'خطة تخصيص لـ 24 ساعة',
      'd2.kd3Desc': 'يحوّل محرك القرار التنبؤات إلى جدول ساعي بين Spot وOn-Demand.',
      'd2.s1Title': 'جمع البيانات',
      'd2.s1Desc': 'جمع مقاييس CloudWatch وسجل أسعار EC2 Spot عبر مكتبة boto3.',
      'd2.s2Title': 'المعالجة المسبقة',
      'd2.s2Desc': 'تنظيف البيانات وإعادة تجميعها ساعياً في pandas وبناء الخصائص الزمنية والخارجية.',
      'd2.s3Title': 'التنبؤ بـ SARIMAX',
      'd2.s3Desc': 'تدريب نموذج SARIMAX مع متغيرات خارجية للتنبؤ بحمل العنقود.',
      'd2.s4Title': 'محرك القرار ولوحة التحكم',
      'd2.s4Desc': 'توليد جدول التخصيص لـ 24 ساعة وعرضه عبر لوحة تحكم Streamlit.',
      'd2.future': 'آفاق التطوير',
      'd2.futureBody': 'مصمم بعقلية إنتاجية: يمكن تطوير المقاربة إلى أداة FinOps متكاملة لتحسين تكاليف السحابة.',
      'd2.status': 'حالة البناء',
      'd2.statusBody': 'هذا المشروع قيد التطوير النشط. ستُضاف النتائج والشيفرة البرمجية مع إتمام كل مرحلة.',

      'd3.kicker': 'الرؤية الحاسوبية / التعلم العميق',
      'd3.teamBadge': 'مشروع جماعي · 6 أعضاء',
      'd3.lead': 'نظام تصنيف صور يقيّم جودة الفواكه (جيد أو رديء) عبر نقل التعلم باستخدام MobileNetV2.',
      'd3.repo': 'عرض مستودع الفريق على GitHub',
      'd3.m1': 'النموذج: MobileNetV2',
      'd3.m2': '12 فئة (6 فواكه × جيد/رديء)',
      'd3.m3': 'حوالي 14,800 صورة',
      'd3.contextBody': 'يعد فرز الفواكه يدوياً بطيئاً وذاتياً وغير متسق بين المشغلين. يؤتمت FreshClass التقييم من صورة واحدة: يرفع المستخدم الصورة ويحصل على تصنيف جيد (اختيار أول) أو رديء (اختيار ثانٍ) مع درجة الثقة.',
      'd3.role': 'دوري',
      'd3.roleTitle': 'مسؤول التوثيق وتقييم الاختبارات',
      'd3.roleDesc': 'ضمن فريق من 6 أعضاء: ملف README، التقرير التقني، توثيق الشيفرة، العرض النهائي، واختبار النموذج وتقييمه.',
      'd3.roleMeta': 'جامعة باجي مختار عنابة · 8 أسابيع (نوفمبر–ديسمبر 2025) · سباقات Agile عبر Jira وGitHub',
      'd3.dataset': 'مجموعة البيانات',
      'd3.ds1': 'Kaggle Fruits 360',
      'd3.ds2': 'Roboflow Universe',
      'd3.ds3': 'صور محلية بالهاتف الذكي',
      'fruit.apple': 'تفاح',
      'fruit.banana': 'موز',
      'fruit.guava': 'جوافة',
      'fruit.lime': 'ليمون أخضر',
      'fruit.orange': 'برتقال',
      'fruit.pomegranate': 'رمان',
      'd3.dsNote': 'حوالي 14,800 صورة، موزّعة بتوازن عند نحو 1,200 صورة لكل فئة، مع تصنيف كل فاكهة إلى جيد أو رديء.',
      'd3.s1Title': 'جمع البيانات وتنظيفها',
      'd3.s1Desc': 'دمج 3 مصادر، وإزالة الصور التالفة، وتوحيد التسميات، ودمج فئة Mixed الغامضة ضمن فئة رديء.',
      'd3.s2Desc': 'تحجيم الصور إلى 128×128، تطبيع القيم بين 0 و1، ترميز one-hot، وتقسيم 70/15/15 للتدريب والتحقق والاختبار.',
      'd3.s3Title': 'تدريب النموذج',
      'd3.s3Desc': 'نموذج MobileNetV2 المدرّب مسبقاً على ImageNet مع مصنف كثيف مخصص وتدريب بـ Adam مع الإيقاف المبكر.',
      'd3.s4Desc': 'حساب الدقة والاسترجاع وF1 لكل فئة مع مصفوفة الارتباك على مجموعة الاختبار.',
      'd3.s5Title': 'النشر',
      'd3.s5Desc': 'خدمة FastAPI REST داخل Docker وواجهة ويب Next.js لرفع الصورة وعرض النتيجة.',
      'd3.modelSel': 'اختيار النموذج',
      'd3.modelSelBody': 'تمت مقارنة خمس معماريات: CNN مخصصة، VGG16، ResNet50، MobileNetV2 وEfficientNet-B0. وقع الاختيار على MobileNetV2 لتوازنه بين الدقة وصغر الحجم (~3.5 مليون معامل) وسرعة الاستدلال.',
      'd3.e1Val': '96.3%',
      'd3.e1Cap': 'دقة الاختبار (2,218 صورة اختبار)',
      'd3.e2Cap': 'فئة',
      'd3.e3Val': '92–99%',
      'd3.e3Cap': 'نطاق F1-score لكل فئة',
      'd3.evalNote': 'معظم الالتباسات تقع بين الجيد والرديء لنفس الفاكهة، وخاصة البرتقال.',
      'd3.challenges': 'التحديات المحلولة',
      'd3.ch1Title': 'عدم توافق Keras 2.x مع 3.x',
      'd3.ch1Desc': 'فشل تحميل النموذج في الواجهة الخلفية. حُلّت المشكلة بتصدير الأوزان وإعادة بناء المعمارية.',
      'd3.ch2Title': 'اختلال توازن الفئات',
      'd3.ch2Desc': 'إعادة موازنة مجموعة البيانات لتضم كل فئة حوالي 1,200 صورة.',
      'd3.ch3Title': 'فئة Mixed الغامضة',
      'd3.ch3Desc': 'دُمجت في فئة الرديء بعد المراجعة اليدوية لمطابقة الحاجة بين الاختيار الأول والثاني.',
      'd3.ch4Title': 'الصور التالفة',
      'd3.ch4Desc': 'اكتشاف وإزالة 47 ملفاً تالفاً.',
      'd3.next': 'الخطوات القادمة',
      'd3.nextBody': 'إضافة أصناف فواكه أكثر، تطبيق هاتف محمول، وكشف فوري عبر كاميرا على خط الفرز.',

      'route.notFoundTitle': 'المشروع غير موجود',
      'route.notFoundDesc': 'دراسة الحالة المطلوبة غير موجودة أو لم تُنشر بعد.',

      'footer.rights': ' — جميع الحقوق محفوظة. هندسة علم البيانات.',
      'footer.top': 'العودة للأعلى ↑',
      'footer.expertise': 'الخبرات',

      'toast.emailCopied': 'تم نسخ البريد الإلكتروني: {email}',
      'toast.emailUnavailable': 'عنوان البريد الإلكتروني غير مضبوط بعد.',
      'toast.cvDownloading': 'جارٍ تحميل السيرة الذاتية (EN)...'
    }
  };

  const WORKFLOW_TOOLS = {
    data: ['Python', 'pandas', 'NumPy', 'boto3'],
    features: ['scikit-learn', 'Regex / Darija', 'Pillow', { en: 'Calendar Signals', fr: 'Signaux calendaires', ar: 'إشارات تقويمية' }],
    model: ['TensorFlow', 'PyTorch', 'MobileNetV2', 'SARIMAX'],
    evaluate: ['Macro F1-Score', { en: 'Confusion Matrix', fr: 'Matrice de confusion', ar: 'مصفوفة الارتباك' }, 'FastAPI', 'Streamlit']
  };

  /* =====================================================
     DOM Helpers & Storage
     ===================================================== */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const store = {
    get(key) {
      try { return localStorage.getItem(key); } catch (e) { return null; }
    },
    set(key, val) {
      try { localStorage.setItem(key, val); } catch (e) {}
    }
  };

  let currentLang = 'en';
  let currentStage = 'data';
  let currentFilter = 'all';
  let currentDetail = null;
  let toastTimer = null;

  function t(key, vars) {
    const dict = I18N[currentLang] || I18N.en;
    let str = dict[key] !== undefined ? dict[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
    if (vars) {
      Object.keys(vars).forEach(k => {
        str = str.replace('{' + k + '}', String(vars[k]));
      });
    }
    return str;
  }

  /* =====================================================
     Toast Feedback (Live Region)
     ===================================================== */
  function showToast(message) {
    const region = $('#toast-region');
    if (!region) return;
    region.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    region.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      region.innerHTML = '';
    }, 3200);
  }

  /* =====================================================
     Contact Links & Copy Email Action
     ===================================================== */
  function setupLinks() {
    $$('[data-link]').forEach(a => {
      const key = a.dataset.link;
      if (key === 'cv') return;
      const val = CONFIG[key];
      if (!val) {
        a.hidden = true;
        return;
      }
      a.setAttribute('href', key === 'email' ? 'mailto:' + val : val);
      if (key !== 'email') {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
    });

    if (!CONFIG.email) {
      $$('[data-copy-email]').forEach(btn => { btn.hidden = true; });
    }

    $$('.link-group').forEach(group => {
      const hasVisible = $$('[data-link], [data-copy-email]', group).some(el => !el.hidden);
      const fb = $('.link-fallback', group);
      if (fb) fb.hidden = hasVisible;
    });
  }

  async function copyEmail() {
    if (!CONFIG.email) {
      showToast(t('toast.emailUnavailable'));
      return;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONFIG.email);
      } else {
        const ta = document.createElement('textarea');
        ta.value = CONFIG.email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(t('toast.emailCopied', { email: CONFIG.email }));
    } catch (e) {
      showToast(CONFIG.email);
    }
  }

  /* =====================================================
     Illustrative Visualizations (Hero Bars + Heatmap)
     ===================================================== */
  function renderVisualPreviews() {
    const heroBars = $('#hero-bars');
    if (heroBars) {
      const bars = [35, 48, 42, 65, 58, 82, 94];
      heroBars.innerHTML = bars.map((h, i) => {
        const opacity = i >= 5 ? 1 : (0.38 + i * 0.08).toFixed(2);
        return `<div class="hero-bar-slot" style="height:${h}%"><div class="hero-bar-fill" style="opacity:${opacity}"></div></div>`;
      }).join('');
    }

    const heatmap = $('#heatmap');
    if (heatmap) {
      let cells = '';
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (r === c) {
            cells += '<div class="heatmap-cell" style="background:var(--primary)"></div>';
          } else {
            const v = ((r * 7 + c * 13) % 10) / 10;
            const op = (0.10 + v * 0.25).toFixed(2);
            cells += `<div class="heatmap-cell" style="background:var(--secondary);opacity:${op}"></div>`;
          }
        }
      }
      heatmap.innerHTML = cells;
    }
  }

  /* =====================================================
     Interactive ML Workflow Inspector (Hero Tabs)
     ===================================================== */
  function renderWorkflowStage(stageKey) {
    currentStage = stageKey;
    const tabs = $$('.workflow-tab');
    tabs.forEach(tab => {
      const active = tab.dataset.stage === stageKey;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    const panel = $('#wf-panel');
    if (panel) panel.setAttribute('aria-labelledby', 'wf-tab-' + stageKey);

    const titleEl = $('#wf-stage-title');
    const descEl = $('#wf-stage-desc');
    const toolsEl = $('#wf-stage-tools');
    if (titleEl) titleEl.textContent = t('wf.' + stageKey + '.title');
    if (descEl) descEl.textContent = t('wf.' + stageKey + '.desc');
    if (toolsEl) {
      const tools = WORKFLOW_TOOLS[stageKey] || [];
      toolsEl.innerHTML = tools.map(item => {
        const label = typeof item === 'string' ? item : (item[currentLang] || item.en);
        return `<span class="chip">${label}</span>`;
      }).join('');
    }
  }

  function setupWorkflowTabs() {
    const tabs = $$('.workflow-tab');
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => renderWorkflowStage(tab.dataset.stage));
      tab.addEventListener('keydown', e => {
        let nextIndex = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex !== null) {
          e.preventDefault();
          tabs[nextIndex].focus();
          renderWorkflowStage(tabs[nextIndex].dataset.stage);
        }
      });
    });
  }

  /* =====================================================
     Project Filtering + Live Status + Empty State
     ===================================================== */
  function applyProjectFilter(filter) {
    currentFilter = filter;
    $$('.filter-btn').forEach(btn => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const cards = $$('.project-card');
    let visibleCount = 0;
    cards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.hidden = !match;
      if (match) visibleCount += 1;
    });

    const visionRow = $('#vision-row');
    if (visionRow) {
      const anyVision = $$('.project-card', visionRow).some(c => !c.hidden);
      visionRow.hidden = !anyVision;
    }

    const empty = $('#projects-empty');
    if (empty) empty.hidden = visibleCount > 0;

    const status = $('#filter-status');
    if (status) {
      status.textContent = t('filter.status', { shown: visibleCount, total: cards.length });
    }
  }

  /* =====================================================
     Trilingual i18n Engine (EN / FR / AR)
     ===================================================== */
  function detectLang() {
    const saved = store.get('lang');
    if (saved === 'en' || saved === 'fr' || saved === 'ar') return saved;
    const prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    for (const p of prefs) {
      const code = String(p).toLowerCase();
      if (code.startsWith('ar')) return 'ar';
      if (code.startsWith('fr')) return 'fr';
      if (code.startsWith('en')) return 'en';
    }
    return 'en';
  }

  function pageTitle() {
    if (currentDetail) {
      let title = currentDetail.dataset.title;
      if (currentLang === 'fr' && currentDetail.dataset.titleFr) title = currentDetail.dataset.titleFr;
      else if (currentLang === 'ar' && currentDetail.dataset.titleAr) title = currentDetail.dataset.titleAr;
      return title + ' | ' + t('person.titleSuffix');
    }
    return t('title.home');
  }

  function applyLang(lang, persist) {
    currentLang = lang;
    if (persist) store.set('lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    $$('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (val !== undefined) el.textContent = val;
    });

    $$('[data-i18n-aria]').forEach(el => {
      const key = el.dataset.i18nAria;
      el.setAttribute('aria-label', t(key));
    });

    const menuBtn = $('#menu-btn');
    const drawer = $('#mobile-drawer');
    if (menuBtn && drawer) {
      const isOpen = !drawer.hidden;
      menuBtn.setAttribute('aria-label', t(isOpen ? 'aria.closeMenu' : 'aria.openMenu'));
    }

    const metaDesc = $('#meta-desc');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.desc'));

    $$('[data-lang-btn]').forEach(btn => {
      const active = btn.dataset.langBtn === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    $$('[data-link="cv"]').forEach(a => {
      const href = CONFIG.cv && CONFIG.cv[lang];
      if (!href) {
        a.hidden = true;
        return;
      }
      a.hidden = false;
      a.setAttribute('href', href);
      a.setAttribute('download', '');
    });

    renderWorkflowStage(currentStage);
    applyProjectFilter(currentFilter);
    document.title = pageTitle();
  }

  /* =====================================================
     Theme Toggle (Dark default, Light optional)
     ===================================================== */
  function applyTheme(theme) {
    const isLight = theme === 'light';
    document.documentElement.classList.toggle('light', isLight);
    store.set('theme', theme);
    const metaTheme = $('#meta-theme');
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#F8FAFC' : '#080C14');
    $$('[data-theme-btn]').forEach(btn => btn.setAttribute('aria-pressed', String(isLight)));
  }

  /* =====================================================
     Accessible Mobile Drawer
     ===================================================== */
  const menuBtn = $('#menu-btn');
  const mobileDrawer = $('#mobile-drawer');
  const drawerBackdrop = $('#drawer-backdrop');
  const menuIconOpen = $('#menu-icon-open');
  const menuIconClose = $('#menu-icon-close');

  function setDrawerOpen(open, restoreFocus) {
    if (!menuBtn || !mobileDrawer || !drawerBackdrop) return;
    mobileDrawer.hidden = !open;
    drawerBackdrop.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', t(open ? 'aria.closeMenu' : 'aria.openMenu'));
    if (menuIconOpen) menuIconOpen.toggleAttribute('hidden', open);
    if (menuIconClose) menuIconClose.toggleAttribute('hidden', !open);
    if (open) {
      const firstLink = $('.mobile-nav-link', mobileDrawer);
      if (firstLink) firstLink.focus();
    } else if (restoreFocus) {
      menuBtn.focus();
    }
  }

  /* =====================================================
     Hash Router & Detail View Progress / TOC
     ===================================================== */
  const homeView = $('#home-view');
  const detailView = $('#detail-view');
  const readingProgress = $('#reading-progress');
  const readingProgressBar = $('#reading-progress-bar');

  function updateReadingProgress() {
    if (!detailView || detailView.hidden || !readingProgressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    readingProgressBar.style.width = pct.toFixed(1) + '%';
  }

  function route() {
    const hash = location.hash;
    const notFound = $('#detail-not-found');
    const detailCta = $('#detail-cta');

    if (hash.startsWith('#/project/')) {
      const slug = hash.slice('#/project/'.length);
      const article = document.getElementById('detail-' + slug);

      homeView.hidden = true;
      detailView.hidden = false;
      if (readingProgress) readingProgress.hidden = false;

      $$('article.detail').forEach(a => { a.hidden = a !== article; });

      if (article) {
        currentDetail = article;
        if (notFound) notFound.hidden = true;
        if (detailCta) detailCta.hidden = false;
      } else {
        currentDetail = null;
        if (notFound) notFound.hidden = false;
        if (detailCta) detailCta.hidden = true;
      }

      document.title = pageTitle();
      window.scrollTo({ top: 0, behavior: 'instant' });
      updateReadingProgress();
      return;
    }

    const wasDetail = !detailView.hidden;
    currentDetail = null;
    detailView.hidden = true;
    homeView.hidden = false;
    if (readingProgress) readingProgress.hidden = true;
    if (readingProgressBar) readingProgressBar.style.width = '0%';
    document.title = pageTitle();

    const target = hash.length > 1 && !hash.startsWith('#/') ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView({ behavior: wasDetail ? 'instant' : 'smooth' });
    } else if (wasDetail) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    revealPassedTimelineItems();
  }

  function revealPassedTimelineItems() {
    $$('.timeline-item:not(.is-visible)').forEach(el => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 40) {
        el.classList.add('is-visible');
      }
    });
  }

  /* =====================================================
     Scroll Spy & Timeline Reveal
     ===================================================== */
  function setupObservers() {
    const timelineItems = $$('.timeline-item');
    if (!('IntersectionObserver' in window)) {
      timelineItems.forEach(el => el.classList.add('is-visible'));
    } else {
      const revealObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
      timelineItems.forEach(el => revealObs.observe(el));
      revealPassedTimelineItems();

      const sections = ['about', 'skills', 'experience', 'projects', 'contact']
        .map(id => document.getElementById(id))
        .filter(Boolean);

      const navObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          $$('[data-nav]').forEach(link => {
            const active = link.dataset.nav === id;
            link.classList.toggle('is-active', active);
            if (active) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      sections.forEach(sec => navObs.observe(sec));
    }
  }

  /* =====================================================
     Event Wiring & Boot
     ===================================================== */
  document.addEventListener('click', e => {
    const langBtn = e.target.closest('[data-lang-btn]');
    if (langBtn) {
      applyLang(langBtn.dataset.langBtn, true);
      return;
    }

    const themeBtn = e.target.closest('[data-theme-btn]');
    if (themeBtn) {
      const root = document.documentElement;
      root.classList.add('theme-anim');
      applyTheme(root.classList.contains('light') ? 'dark' : 'light');
      clearTimeout(window.__themeAnim);
      window.__themeAnim = setTimeout(() => root.classList.remove('theme-anim'), 350);
      return;
    }

    const filterBtn = e.target.closest('.filter-btn');
    if (filterBtn) {
      applyProjectFilter(filterBtn.dataset.filter);
      return;
    }

    const copyBtn = e.target.closest('[data-copy-email]');
    if (copyBtn) {
      copyEmail();
      return;
    }

    const cvLink = e.target.closest('[data-link="cv"]');
    if (cvLink) {
      showToast(t('toast.cvDownloading'));
      return;
    }

    const jumpBtn = e.target.closest('[data-jump]');
    if (jumpBtn) {
      const target = document.getElementById(jumpBtn.dataset.jump);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (e.target.closest('.mobile-nav-link') || e.target.closest('#mobile-drawer [data-link="cv"]')) {
      setDrawerOpen(false, false);
    }
  });

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      setDrawerOpen(mobileDrawer.hidden, false);
    });
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => setDrawerOpen(false, true));
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileDrawer && !mobileDrawer.hidden) {
      setDrawerOpen(false, true);
    }
  });

  const resetFilterBtn = $('#reset-filter-btn');
  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => applyProjectFilter('all'));
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('scroll', () => {
    updateReadingProgress();
    revealPassedTimelineItems();
  }, { passive: true });

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  setupLinks();
  renderVisualPreviews();
  setupWorkflowTabs();
  setupObservers();
  applyTheme(store.get('theme') === 'light' ? 'light' : 'dark');
  applyLang(detectLang(), false);
  route();
})();
