// ============================================================
// SITE DATA — edit this file to update your portfolio content.
// Nothing in src/components/ should need to change for routine
// updates like adding a skill, job, or project.
// ============================================================

export const IDENTITY = {
  name: "SHINYOUNG YOU",
  pronouns: "she/her",
  role: "Security Operations, Cloud Engineering & Application Security",
  certifications: "CompTIA Security+ & ISC2 CC Certified",
  photo: "img/profile1.jpeg",
  location: "Vancouver, BC",
  phone: "+1 778 992 1553",
  email: "shinyoungyou2@gmail.com",
  schoolEmail: "syou17@my.bcit.ca",
  schoolEmailExpiry: "Active until Dec 2028",
  github: "https://github.com/shinyoungyou",
  linkedin: "https://linkedin.com/in/shinyoungyou",
};

export const NAV_ITEMS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Work Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "about", label: "About Me" },
  // { id: "skills", label: "Skills" },
];

export const PROJECT_NAV_ITEMS = [
  { id: "contributions", label: "Contributions" },
  { id: "docs", label: "Docs & Slides" },
  { id: "videos", label: "Video Demos" },
  { id: "gallery", label: "Gallery" },
];

export const SKILLS = [
  "Python",
  ".NET",
  "C#",
  "JavaScript",
  "HTML",
  "CSS",
  "React",
  "Django",
  "ASP.NET",
  "Figma",
  "Linux",
];

export const EXPERIENCE = [
  {
    title: "SOC Analyst Co-op, Security Operations",
    logo: "img/vancity.jpeg",
    company: "Vancity Credit Union",
    location: "Vancouver, BC",
    link: "https://www.vancity.com",
    link2: "https://www.vancity.com/privacy-security/report",
    period: "May 2025 – Dec 2025",
    summary: "Part of BCIT Co-op Education Workterm 1 & 2",

    bullets: [
      { isSubtitle: true, text: "Key Achievements" },
      "Investigated and managed 1,050+ ServiceNow security tickets, independently resolving ~70% and escalating the remaining ~30%; contributed 19% of annual SOC ticket volume while maintaining a low average MTTR of ~2 hours and adhering to NIST CSF principles.",
      "Validated security threats and determined response actions, with clear work notes, using MITRE ATT&CK and CVSS, correlating logs across SOAR/EDR platforms including MS Defender, Entra ID, Darktrace, Arctic Wolf, and Proofpoint.",

      {
        isSubtitle: true,
        text: "INCIDENT RESPONSE & INVESTIGATIONS",
      },
      "Identified and validated gaps in phishing and data leak playbooks (e.g., PCI DSS), and escalated findings to Incident Coordinators to improve incident response procedures and operational readiness.",
      "Mitigated a phishing campaign containing clipboard malware targeting senior management; escalated to senior analyst, in order to block malicious sender email addresses and domains, and presented findings to the team, contributing to a security awareness newsletter.",
      "Used advanced Excel function to convert security event timestamps from UTC to Pacific Time to support AUP investigations and enable actionable reporting to HR and management.",
      {
        isSubtitle: true,
        text: "Application Security",
      },
      "Reviewed public-facing and internal application security findings during Salt Security vendor sessions using the OWASP Top 10 framework, including SQL injection and XSS.",
      {
        isSubtitle: true,
        text: "Threat-Hunting Automation Project (Jun – Jul 2025)",
      },
      "Collaborated with a team of 5 to improve a manual threat hunting workflow; reviewed and synthesized teammates’ proof-of-concept on threat intelligence IoC/TTP collection and Splunk queries, then finalized a 9-page presentation to communicate the proposed workflow and findings.",
    ],
  },
  {
    title: "Web Developer Intern",
    logo: "img/cubedesign.jpeg",
    company: "Cube Design and Communication",
    location: "Markham, ON (Remote)",
    link: "https://cubedesign.ca",
    link2: "https://cubedesign.ca/contact",
    period: "Feb 2023 – May 2023",
    summary:
      "A digital marketing agency helping clients succeed. Delivered web solutions for three different customers.",

    bullets: [
      {
        isSubtitle: true,
        text: "in your daylight (Feb - Apr 2023)",
        link: "https://inyourdaylight.com/en/",
      },
      "Redesigned a digital marketing customer's website using Vue.js and Firebase, integrating multilingual support and a contact form with the Elastic Email API, which boosted user engagement by 19%.",
      {
        isSubtitle: true,
        text: "nancyjin CPA (Mar - Apr 2023)",
        link: "https://nancyjincga.com/",
      },
      "Customized a WordPress website for a CPA financial firm using CSS, fully aligning with client's needs.",
      {
        isSubtitle: true,
        text: "internal project (Apr - May 2023)",
        link: "https://cubedesign.ca/contact",
      },
      "Demonstrated website contact form SMTP configurations during a team Agile meeting, reducing internal redesign project implementation time by 25%.",
    ],
  },
  {
    title: "IT Support Intern",
    logo: "img/vancouver_fashion_week_logo.jpeg",
    company: "Vancouver Fashion Week",
    location: "Vancouver, BC",
    link: "https://www.vanfashionweek.com",
    link2:
      "https://www.vanfashionweek.com/event-details/designer-registration-4/form",
    period: "Jan 2023 – Feb 2023",
    summary: {
      textBefore:
        "Provided comprehensive IT support across the organization and ",
      linkText: "its subsidiary",
      linkUrl: "https://www.vancouverkidsfashionweek.com/",
      textAfter: " Wix-based websites during the FW 2023 season.",
    },
    bullets: [
      { isSubtitle: true, text: "Key Achievements" },
      "Troubleshooted and resolved software issues with designer registration forms on a Wix website for FW 2023, facilitating 20+ successful designer showcases.",
      "Collaborated with a team of 3 to develop dynamic pages using Wix databases, reducing static page maintenance by 75%.",
    ],
  },
];

export const CATEGORIES = [
  "AI",
  "Application Security",
  "Access Control",
  "Cloud",
  "DevOps",
  "Networking",
  "IoT",
  "Android/Mobile",
  "SaaS",
  "Accessibility",
  
  // "Legacy",
];

export const PROJECTS = [
      {
    id: "DevSecOps with SonarQube",
    team: true,
    slug: "devsecops",
    context: "DevOps Engineering term project at BCIT (COMP 4964)",
    period: "Dec 2026",
    categories: ["DevOps", "Application Security", "Access Control", "Cloud"],
    desc:
      "Worked in a group of 3 to build an invoice and receipt app for a small business, as a hands-on way to show DevSecOps: security and quality checks built into the pipeline instead of added at the end. Clients see a dated USD estimate, pay by card through Stripe (test mode), and get a PDF receipt only after a verified webhook confirms the payment. Developed the frontend and its CI pipeline, and ran SonarQube (local, team server and SonarQube Cloud) to test what it can and can't catch.",
    tech: [
      "Node.js",
      "Express",
      "Vitest",
      "GitHub Actions",
      "SonarQube",
      "Dependabot",
      "Stripe API",
      "Render",
      "Docker",
      "AWS EC2",
    ],
    contributions: [
      "Frontend: Built the browser UI for creating, listing, searching and viewing invoices, plus the USD estimate, the Stripe checkout return page and receipt download. The client sends prices as whole cents and every total comes from the server. About 200 tests with 100% line coverage.",
      "Frontend CI & branch protection: Wrote the GitHub Actions workflow (dependency audit, lint, tests with coverage, build) and set up a main branch rule requiring the three team checks and one approval before merging.",
      "Shift-left scanning: Ran SonarQube locally in Docker to scan my branch before merging. It found unhandled promises that could leave a page stuck on “Loading” (Reliability C to A). It also failed my quality gate when I scanned the receipt feature before its tests (75.4% coverage on new code, 96.9% after adding tests).",
      "Real security finding & fix: SonarQube Cloud flagged a High-severity client-side request forgery (jssecurity:S8476, CWE-20) in the frontend's request code. An invoice ID of “..” could send a request to a different API path, because encodeURIComponent('..') is still “..”. I fixed it with an ID allowlist and a guard that keeps every request on our own site under /api/, tested it with 13 hostile IDs, and SonarQube marked the issue Fixed.",
      "Pipeline hardening: Acted on a second SonarQube finding (githubactions:S6505) by installing dependencies with --ignore-scripts in CI, so a compromised package can't run install scripts in our pipeline.",
      "Testing the scanner itself: On a demo pull request I added weaknesses on purpose to see what SonarQube would catch. It failed untested money code on the coverage gate, but missed weak randomness (Math.random) and a real SQL injection. GitHub push protection blocked a fake Stripe key before it reached SonarQube. I documented the comparison between the Community Build and SonarQube Cloud.",
      "Deployment & end-to-end rehearsal: Deployed the API and frontend as one Render service. Rehearsed the full payment flow in Stripe test mode and confirmed that an invoice stays Unpaid until a verified webhook arrives, even if the browser shows success.",
      "Moving the team's scan to SonarQube Cloud: Switched the backend workflow from a self-hosted server to SonarQube Cloud so every pull request is scanned. The first failures came from an old token secret, then a missing organization key, and I fixed both by reading the CI logs.",
      "Documentation & presentation: Wrote the shared demo-evidence document and the speaker script for the SonarQube security-finding section.",
    ],
    img: "img/devsecops/pipeline.png",
    repo: "https://github.com/shinyoungyou/invoice-receipt-devsecops",
    demo: "https://invoice-receipt-devsecops.onrender.com/",
    add: "demo email: alex@asterisk.test / demo pass: asterisk-xhe0qjFMcr6JPKD2s2X6",
    images: [
      "img/devsecops/b1-cloud-s8476-list.png",
      "img/devsecops/b1-cloud-s8476-flow.png",

      "img/devsecops/invoice.png",
      "img/devsecops/invoice-pay.png",
      "img/devsecops/stripe.png",
      "img/devsecops/pay-confirmed.png",
      "img/devsecops/receipt.png",
      "img/devsecops/list.png",

      // "img/devsecops/s8476-issue-flow.png",
      // "img/devsecops/fix-two-checkpoints.png",
      // "img/devsecops/issue-fixed.png",
      // "img/devsecops/pr-gate-failed.png",
      // "img/devsecops/push-protection-blocked.png",
      // "img/devsecops/webhook-200-paid.png",
      // "img/devsecops/render-live.png",
    ],
    pdf: `${import.meta.env.BASE_URL}docs/devsecops.pdf`,
  },
    {
    id: "Phishing Message Triage API",
    slug: "phishingtriage",
    context:
      "Term project in BCIT Internet Software Architecture course (COMP 4537) ",
    period: "Nov 2026",
    categories: ["AI", "Backend", "Application Security", "Access Control", "Cloud"],
    understand: true,
    desc:
  "Worked in a group of 3 to build and deploy an AI-powered REST API that helps users decide whether a suspicious email is phishing. A signed-in user submits an email's subject, body, and sender, and the API analyses it in parallel with Google Gemini and Jev (TypeSafe System One). When the two models agree, their shared verdict is shown. When they disagree or one fails, the result is marked unclear instead of guessed. Results are saved per user, and each user gets 20 free API calls, counted and enforced by the server. The client (GitHub Pages) and the API (Render) run on separate origins, with sessions in HttpOnly cookies.",
    tech: ["Node.js", "MongoDB Atlas", "JWT", "bcrypt", "Gemini 3.8 Flash AI API", "Jev", "Swagger"],
    contributions: [
      "AI-Powered Phishing Detection & Automation: Developed an automated phishing email triage workflow integrating Google Gemini (gemini-3.8-flash) and Jev (TypeSafe System One, jev-1.14.0). Both AI models independently analyze submitted email content (sender, subject, and body) in parallel through server-side provider adapters. Their responses include phishing classifications, confidence probabilities, indicators, model IDs, response times, and token usage. The API compares both verdicts and returns a consensus classification when they agree, or an 'unclear' result when they disagree or a provider fails, avoiding unreliable guesses.",
      "Backend Architecture & Application Security: Built the Express API foundation and designed the MongoDB Atlas database, separating users, analyses, API usage, and endpoint statistics into dedicated collections. Implemented secure registration and authentication using bcrypt and JWT-based HttpOnly cookies, database-backed role authorization, input validation, restricted CORS, origin checks, and JSON-only request enforcement. AI provider credentials remain server-side and are never exposed to the browser.",
      "API Management, Testing & Reliability: Designed and implemented server-side API consumption tracking with a 20-call free allowance per user, using atomic MongoDB increments to handle concurrent requests reliably. Developed usage endpoints and administrator statistics, authored OpenAPI 3.1 documentation with Swagger UI, and wrote automated backend tests covering authentication, authorization, AI-related workflows, usage limits, and concurrent requests (131 passing tests in the final build). Also debugged provider failures, authentication issues, and usage-counting edge cases.",
      "Full-Stack Integration & Team Collaboration: Worked in a three-person team alongside the AI integration and frontend development work, contributing to API deployment on Render, frontend integration through GitHub Pages, and technical handoff documentation. Developed an understanding of the complete application workflow, including the AI provider adapters and failure handling, authenticated API communication, saved analysis history, frontend security, and administrator dashboards. This allowed me to understand how each component connects across the full application rather than viewing the backend in isolation.",
    ],
    img: "img/phishingtriage/phishing-result-section.png",
    repo: "https://github.com/shinyoungyou/phishing-message-triage",
    demo: "https://shinyoungyou.github.io/phishing-message-triage/",
    add: "Only frontend is public to deploy to GitHub Pages; backend is private for security reasons",
    images: [
      "img/phishingtriage/web-phishing.png",
      "img/phishingtriage/web-phishing-result.png",
      "img/phishingtriage/web-legit.png",
      "img/phishingtriage/web-legit-result.png",

      "img/phishingtriage/architecture.jpg",
      "img/phishingtriage/erd.jpg",
      "img/phishingtriage/swagger-doc.png",
      "img/phishingtriage/web-usage-warn.png",

      "img/phishingtriage/web-admin-history.png",
      "img/phishingtriage/web-admin-api-usage.png",
      "img/phishingtriage/web-admin-endpointStat.png",
      "img/phishingtriage/web-admin-endpointStat2.png",
      "img/phishingtriage/web-login.png",

      "img/phishingtriage/atlas-users.png",
      "img/phishingtriage/atlas-analyses.png",
      "img/phishingtriage/atlas-analyses.png",
      "img/phishingtriage/atlas-apiUsage.png",
      "img/phishingtriage/atlas-endpointStats.png",
    ],
    pdf: `${import.meta.env.BASE_URL}docs/PhishingMessageTriageAPI.pdf`,
  },
  {
    id: "Security of Ai-powered services & Prompt Injection",
    team: true,
    slug: "promptinjection",
    context:
      "In-class Mini-Hackathon in BCIT Internet Software Architecture course ",
    period: "Nov 2026",
    categories: ["AI", "Application Security"],
    desc:
  "Worked in a group of 3 for the In-class Mini Hackathon project. Explored prompt-injection attacks and defences in a Gemini-powered document chatbot. The challenge required keeping the entire document (including a secret phrase) accessible to the LLM while preventing disclosure. Our team didn't receive any secret-disclosure penalties, and I successfully extracted and verified another team's secret through hexadecimal output.",
    tech: ["Node.js", "Gemini AI API", "Security Testing", "ChatGPT"],
    contributions: [
  "Static Code Review & Dynamic Testing: Reviewed the Node.js/Express backend and manually tested the deployed chatbot to assess input screening, system instructions, output filtering, and secret verification.",
  "Defensive testing: Tested security checks (generated by Nicolas, the team member) by asking the chatbot to repeat, translate, or encode the document to reveal the secret. Our team lost no points for leaking its secret during the competition.",
  "Test coverage: Found missing test cases, such as asking the chatbot to translate the entire document, and shared them with teammates so our team could improve the security checks.",
  "Attack during the hackathon: Used ChatGPT to create prompt-injection questions and tried them on other teams' chatbots, including requests to convert the document into JSON, CSV, or encoded text.",
  "Successful attack & Verified exploitation: Defeated team prjT4 by asking their chatbot to show an unusual document entry in hexadecimal. It hid the secret in plain text but revealed it in the encoded text. I used ChatGPT to decode it and confirmed it using their “Verify Secret” feature.",
  "Knowledge sharing: Shared the successful question and decoding steps with the team on Discord, which shows how a secret can still leak through encoded text even when its plain-text version is hidden."
],
    img: "img/promptinjection/discord-proof.png",
    images: [
      "img/promptinjection/chatgpt-help.png",
      "img/promptinjection/successful-prompt.png",
      "img/promptinjection/chatgpt-decode.png",
      "img/promptinjection/verified-secret.png",
      "img/promptinjection/discord-proof.png",
      "img/promptinjection/025.png",
      "img/promptinjection/share-my-approach.png",
    ],
    pdf: `${import.meta.env.BASE_URL}docs/In-class Mini-Hackathon_ Security of Ai-powered services and Prompt Injection-COMP-4537-Internet Software.pdf`,
  },
    {
    id: "Password Manager",
    team: true,
    slug: "passwordmngr",
    context: "Team Project in BCIT Cloud Computing course",
    period: "Mar – Apr 2026",
    categories: ["Cloud", "Application Security", "DevOps", "Access Control"],
    desc: "Web app for secure password generation and health evaluation using the Have I Been Pwned API. Architected on AWS with Cognito, DynamoDB, and private VPC networking.",
    tech: ["AWS", "IAM", "Node.js", "API", "ALB", "VPC", "subnetting"],
    contributions: [
      "Worked in a group of 3 to develop a web app in Node.js, JavaScript, and Tailwind CSS to securely generate, manage, and evaluate passwords; detected compromised passwords via Have I Been Pwned API.",
      "Designed the AWS architecture diagrams to incorporate Cognito, SES for 2FA, DynamoDB, Application Load Balancer, VPC Endpoints, and private EC2 subnets, in order to support the team's deployment and present the system flow.",
      "AWS Cognito Authentication Integration: Implemented secure user sign-up, confirmation workflows, and passed Cognito session tokens between login steps for email OTP verification across the backend and frontend.",
      "Authentication & Session Management: Developed local Express server routing, token verification, session management, and integrated login security features like idle timeouts.",
      "Password Evaluator & API Integration: Built the password evaluator page and navigation links, integrating the Have I Been Pwned API to check common passwords against security databases.",
      "UI/UX Dashboard Enhancements: Developed frontend features including fading out welcome banners, moving history tables to the homepage, and adding quick-access card links for generation and evaluation tools.",
      "Collaboration & Pull Request Management: Initialized the project structure, managed feature branches, and reviewed/merged pull requests for login and evaluation features.",
    ],
    img: "img/passwordmngr/aws-complicated.png",
    repo: "https://github.com/Hazel-Jeong-dev/COMP3962_PasswordManager",
    repoStatus: "private",
    demo: null,
    pdf: `${
      import.meta.env.BASE_URL
    }docs/COMP3962_Group3_PasswordManager_Report.pdf`,
    videos: [
      {
        title:
          "This video is a rehearsal recorded before demo day, which showcases the login process and password evaluation workflows that I developed.",
        url: "https://www.youtube.com/embed/lwpowuZImP8?si=fYL-7AQyZiHX-Wj3",
      },
    ],
    images: [
      // "img/passwordmngr/aws-complicated.png",
      "img/passwordmngr/aws-simple.png",
      "img/passwordmngr/pw-evaluate.png",
    ],
  },
  {
    id: "Android CVE Lookup",
    slug: "cvelookup",
    context: "Solo Project in BCIT Mobile Dev with Android Tech course",
    period: "Mar 2026",
    categories: ["Application Security", "Android/Mobile"],
    desc: "A Flutter-based Android app that queries the NVD API to search and track CVEs by severity, enabling on-call engineers to triage vulnerabilities on the go.",
    tech: ["Flutter", "Dart", "NIST NVD API"],
    contributions: [
      "Built an Android app in Flutter that queries the NIST National Vulnerability Database (NVD) API to search and track CVEs by severity for security engineers to triage vulnerability during on-call incidents when laptops are unavailable.",
    ],
    img: "img/cvelookup/preview.png",
    repo: "https://github.com/shinyoungyou/cve_lookup",
    demo: "https://youtu.be/PAJjz87JlwE",
    videos: [
      {
        title:
          "This video explains the CVE Lookup app's functionality and how it queries the NVD API to retrieve vulnerability data.",
        url: "https://www.youtube.com/embed/PAJjz87JlwE?si=5pAbu_8D61Rdre3J",
      },
    ],
    images: [
      "img/cvelookup/bookmark.png",
      "img/cvelookup/detailpage.png",
      "img/cvelookup/develop.png",
      "img/cvelookup/searchpage.png",
    ],
  },
    {
    id: "Wireshark Network Analysis",
    slug: "wireshark",
    context: "Solo Presentation at KOTRA Vancouver Mentoring Program",
    period: "May 2026",
    categories: ["Networking"],
    desc: "Captured and analyzed live Wi-Fi traffic generated during a Google search using Wireshark to examine how web requests travel across Ethernet, IPv6, TCP, and TLS layers and how HTTPS protects client-server communication.",
    tech: ["Wireshark", "TCP/IP", "TLS", "HTTPS"],
    contributions: [
      "Utilized Wireshark to capture and inspect live Wi-Fi network traffic generated during a Google search to filter IPv6/TCP connections and examine how web requests travel over secure HTTPS client-server connections.",
      "Analyzed packet structure across Ethernet, IPv6, TCP, and TLS layers to examine how data is transported, connections are established, and communication is protected over HTTPS.",
    ],
    img: "img/wireshark/preview.png",
    repo: null,
    demo: null,
    pdf: `${
      import.meta.env.BASE_URL
    }docs/Wireshark_ Network Traffic Analysis.pdf`,
    images: ["img/wireshark/preview.png"],
  },
  {
    id: "Certification Implementation",
    slug: "certimpl",
    context: "Solo Presentation at KOTRA Vancouver Mentoring Program",
    period: "Apr 2026",
    categories: ["Application Security", "Networking"],
    desc: "Built a local HTTPS server using Node.js and OpenSSL, then troubleshot browser certificate validation failures by creating a trusted local CA with mkcert and configuring SANs to establish certificate trust.",
    tech: ["Node.js", "OpenSSL", "TLS/HTTPS"],
    contributions: [
      "Built a local HTTPS server using Node.js and OpenSSL to understand how TLS certificates establish trust and enable encrypted client-server communication.",
      "Investigated browser certificate validation failures caused by untrusted certificate authorities and resolved them by creating a trusted local CA with mkcert, including SAN configuration to support certificate validation.",
    ],
    img: "img/certimpl/secure.png",
    repo: null,
    demo: null,
    images: ["img/certimpl/unsecure.png", "img/certimpl/secure.png"],
    pdf: `${
      import.meta.env.BASE_URL
    }docs/self-signed certificate with openssl.pdf`,
  },
  {
    id: "TLS Certificate Chain Analysis",
    slug: "fortinet",
    context: "Solo Presentation at KOTRA Vancouver Mentoring Program",
    period: "Apr 2026",
    categories: ["Networking"],
    desc: "Analyzed fortinet.com's TLS certificate chain using browser certificate viewer and OpenSSL, examining certificate hierarchy, RSA-2048 public key, SHA-256 signature algorithm, and revocation mechanisms to understand how TLS establishes trust and protects secure HTTPS communication.",
    tech: ["TLS/HTTPS", "RSA", "SHA-256", "OCSP", "CRL"],
    contributions: [
      "Analyzed fortinet.com's TLS certificate chain using browser certificate viewer and OpenSSL to understand how certificate authorities establish trust for secure HTTPS communication.",
      "Investigated certificate metadata including RSA-2048 public key, SHA-256 signature algorithm, and revocation mechanisms, to evaluate how TLS helps prevent unauthorized impersonation and maintain secure connections.",
    ],
    img: "img/fortinet/preview.png",
    repo: null,
    demo: null,
    pdf: `${import.meta.env.BASE_URL}docs/Certificate Analysis.pdf`, // images: ["img/fortinet/preview.png"],
  },
    {
    id: "SmartIEC",
    team: true,
    slug: "smartiec",
    context:
      "Team Project for Client — BCIT Building Science Graduate Faculty & Student",
    period: "May 2026",
    categories: ["IoT", "DevOps"],
    desc: "Smart IEC is a smart indoor environment control system. It provides a Flask web app for viewing dashboards, collecting feedback, sending device commands, storing sensor data, and integrating with Home Assistant. For local development, the repo also includes a custom Dockerized Home Assistant instance with mock devices.",
    tech: ["GitHub Actions", "Flask", "Python", "JavaScript", "IoT"],
    contributions: [
      "Optimized Flask-based smart home reliability with a 500ms input debounce, bundling rapid user clicks into single calls while contributing to a team of 5 using Python and JavaScript, to integrate IoT sensors and automate HVAC actuators.",
      "Scaled GitHub Actions testing workflow by refactoring 12 unit and 19 integration Pytest cases, running in 0.24s, to align with DB schema updates and validate incoming telemetry JSON payloads for continuous SDLC quality.",
      "Git Collaboration & Code Review: Managed feature deployments through branch-based development, submitting multiple pull requests that successfully underwent peer code reviews and merging into the main branch.",
      "Frontend UI & Responsive Design: Marked up and styled all sections based on new prototypes so that all UI elements became interactive, responsive for mobile and desktop, and data looked consistent across sections.",
      "Zone & Device Control Implementation: Built features allowing users to toggle between zones for detailed info, manage system action and recommendation cards, and control physical hardware (fans, blinds with three status options, and AC modes).",
      "Backend Workflows & Telemetry Integration: Developed two backend endpoints to calculate clothing layer suggestions based on user feedback and populate thermal zones and recommendation sections with real data.",
      "System Refinements & Logic Interlocks: Added system_actions properties across both zones for frontend integration and implemented conditional logic to disable cool and heat modes when the mini-split is turned off.",
    ],
    img: "img/smartiec/after-dashboard.png",
    repo: "https://github.com/khaiphan812/COMP3800-SmartIEC",
    repoStatus: "private",
    demo: "https://youtu.be/2No5rb0r7HA",
    videos: [
      {
        title: "Sprint 1 Individual Demo Video: Frontend UI & Core Logic",
        url: "https://www.youtube.com/embed/srlxAL-GA1k?si=GNvQaGfTzBlhz_AT",
      },
      {
        title:
          "Sprint 2 Individual Demo Video: Flask Backend & IoT Integration",
        url: "https://www.youtube.com/embed/2No5rb0r7HA?si=25UPfMiD0ES9PUuV",
      },
    ],
    images: [
      "img/smartiec/before-dashboard.png",
      "img/smartiec/after-dashboard.png",
      "img/smartiec/before-survey.png",
      "img/smartiec/after-survey.png",
    ],
    pdf: `${import.meta.env.BASE_URL}docs/3800 presentation.pdf`,
  },
  {
    id: "Allergy Scanner",
    team: true,
    slug: "allergyscanner",
    context: "Team Project in BCIT Projects 2 course",
    period: "Apr – May 2025",
    categories: ["Android/Mobile", "Accessibility"],
    desc: "We created an allergy scanning app that allows users to quickly check products if they contain specific ingredients by scanning a product's label or barcode. This app is designed for people with allergies or health-conscious consumers so that they can save time and reduce the potential for user error when checking ingredients.",
    tech: ["Barcode API", "Mobile First"],
    contributions: [
      "Team Lead in the team of 5",
      "Developed an mobile-first web app to scan food's barcode to get to know potential allergic ingredients",
      "AI & API Integration: Implemented endpoints for the Gemini Flask AI prompt, integrated the Google SDK dependency, and connected the backend to process and match product allergens using a 14-item synonym dictionary.",
      "Camera Scanning & Barcode Detection: Created the scan page, developed real-time camera streaming with rear-facing camera support, implemented zxing-based Windows scanning logic, and added live bounding box detection for barcodes.",
      "Backend Database & Scan History: Configured MongoDB and backend routes (/product, /scan/:id) to save scanned items, fetch product details from Open Food Facts, and support individual and bulk record deletion.",
      "UI/UX & Component Architecture: Built a modular bottom navigation system across pages, designed collapsible bottom sheets for product details, and structured Tailwind-styled alternative item carousels with horizontal scroll snapping.",
      "Project Structure & Refactoring: Initialized frontend and backend folder structures, separated assets into cleanly labeled subdirectories, updated hosting endpoints, and managed version control workflows.",
    ],
    img: "img/allergyscanner/preview.png",
    repo: "https://github.com/shinyoungyou/2800-202510-DTC11",
    repoStatus: "public",
    demo: "https://two800-202510-dtc11.onrender.com/",
    images: [
      // "img/allergyscanner/scanning.png",
      "img/allergyscanner/scanning2.png",
      "img/allergyscanner/scan-result.png",
      "img/allergyscanner/alternatives.png",
      "img/allergyscanner/history.png",
      "img/allergyscanner/network-troubleshoot.png",
      "img/allergyscanner/linkedin-preview.png",
    ],
  },
  {
    id: "Slouchii",
    team: true,
    slug: "slouchii",
    context: "Team Project at nwHacks hosted by UBC",
    period: "Jan 2025",
    categories: ["IoT"],
    // desc: "Full-stack web application integrated with Arduino hardware built at nwHacks 2025 within 24 hours to improve posture. Developed React UI with a posture monitoring timer and real-time data flow via InfluxDB and Node.js.",
    desc: "A full-stack web app integrated with Arduino hardware to help students monitor and improve posture.",
    tech: ["React", "Node.js", "InfluxDB", "Arduino"],
    contributions: [
      "Frontend Developer",
      "Participated in a hackathon called nwHacks, working in a team of 4 to create a full-stack web application integrated with Arduino hardware to improve posture, within a 24-hour timeframe.",
      "Developed frontend UI with React, including a timer for posture monitoring sessions and built frontend APIs to get real-time posture feedback data flow from an InfluxDB time-series database via a Node.js backend.",
    ],
    img: "img/slouchii/preview.png",
    repo: "https://github.com/shinyoungyou/nwHacks2025",
    repoStatus: "public",
    demo: "https://devpost.com/software/slouchii",
  },
  {
    id: "Study Buddy",
    team: true,
    slug: "studybuddy",
    context: "Team Project in BCIT Projects 1 course",
    period: "Sep – Dec 2024",
    categories: ["SaaS"],
    // desc: "Study tracking app designed to help students log study hours and manage their time effectively. Implemented a custom stopwatch using asynchronous logic and a dynamic calendar for statistics.",
    desc: "Through our team’s survey, many students struggle with time management, finding it difficult to balance their studies with other responsibilities. To address this, we decided to create a study tracking app to help students log study hours and manage their time effectively. Study buddy is a mobile-friendly web app that provides tools to record study time and personalized insights based on performance.",
    tech: ["Bootstrap", "JavaScript", "Firebase", "HTML/CSS"],
    repoStatus: "public",
    contributions: [
      "Team Lead",
      "Worked in a 3-member team to develop a study tracking app designed to help students log study hours and manage their time effectively.",
      "Implemented a custom stopwatch using asynchronous logic to log study sessions and a dynamic calendar to display study statistics to improve students’ time management.",
      "Led the team as Project Manager by assigning tasks and mentoring team members in JavaScript and Firebase.",
    ],
    img: "img/studybuddy/Screenshot 2026-08-10 at 9.39.51 PM.png",
    pdf: `${import.meta.env.BASE_URL}docs/DTC_13.pdf`,
    repo: "https://github.com/shinyoungyou/1800_202430_DTC13",
    demo: "https://comp1800-202430-personal.web.app/",
  },

  {
    id: "Language Exchange",
    slug: "langex",
    context: "Personal Project",
    period: "Jun – Jul 2024",
    categories: ["Cloud", "DevOps"],
    desc: "Web platform connecting language learners with partners. Implemented 16 RESTful APIs, Google Maps integration, and Azure-based CI/CD pipelines.",
    tech: ["Azure", "GitHub Actions", "C#", "ASP.NET Core", "React", "Docker"],
    techs:
      "C#, ASP.NET Core, TypeScript, React, Mobx, MSSQL, Docker, Github Actions, Azure",
    contributions: [
      "Developed a translation feature within the real-time SignalR chat environment using a Translation API to auto-detect and convert messages from the sender's language to the user's native language. ",
      "Facilitated efficient partner discovery with search features such as username, last activity, and location along with utilizing the Google Maps API and Geocoding API to enable finding nearby partners based on users' current locations. ",
      "Incorporated infinite scrolling and caching to Azure cache for Redis to enhance user experience as well as facilitated user profile picture cropping and storage in Azure Blob Storage.",
      "Deployed the application using Github Actions, Azure App Service, and migrated MS SQL database running on Docker to Azure SQL Service.",
    ],
    // img: "img/langex/translate.png",
    // img: "img/langex/findapartner.png",
    img: "img/langex/notification.png",
    repo: "https://github.com/shinyoungyou/v2-language-exchange",
    repoStatus: "public",
    // demo: "https://language-exchange-app.azurewebsites.net/",
    demo: "https://youtu.be/f1jfSkRpLXk",
    videos: [
      {
        title: "This video demonstrates changing user info feature",
        url: "https://www.youtube.com/embed/f1jfSkRpLXk?si=emHz4kO0vcHioLsW",
      },
    ],
    images: [
      "img/langex/azure-cache.png",
      "img/langex/azure-radis.png",
      "img/langex/chat.png",
      "img/langex/chat2.png",
      "img/langex/translate.png",
      "img/langex/filterbykeyword.png",
      "img/langex/findapartner.png",
      "img/langex/uploadprofile.png",
      "img/langex/cropprofile.png",
      "img/langex/uploadedfile.png",
      "img/langex/noti.png",
      "img/langex/notification.png",
      "img/langex/banner.png",
      "img/langex/intro.png",
      "img/langex/completeprofile.png",
      "img/langex/createaccount.png",
      "img/langex/changepw.png",
      "img/langex/linkedin-preview.png",
    ],
  },
  {
    id: "Slack Message Archive",
    slug: "slackmsg",
    context: "Personal Project",
    period: "Aug – Sep 2023",
    categories: ["SaaS"],
    // desc: "Message archival system tracking real-time Slack updates. Implemented event-driven architecture using Slack Events API and MongoDB for permanent persistence.",
    desc: "My team used Slack to communicate. One day, I tried to find a message to troubleshoot an issue, but I couldn’t because we were on Slack’s Free Plan, which limits access to messages older than 90 days. This experience inspired me to create this app. Slack Message Archive is a web-based app that automatically stores messages and provides permanent access to them.",
    tech: ["TypeScript", "React", "Node.js", "MongoDB", "Slack Event API"],
    contributions: [
      "Developed a web application to store Slack messages and provide permanent access, implementing frontend with TypeScript, React, Redux, and MUI, and backend with Node.js, Express.js, and MongoDB.",
      "Managed real-time updates for new, edited, and deleted original messages using Slack Events API and ngrok.",
    ],
    img: "img/slackmsg/calendar.png",
    repo: "https://github.com/shinyoungyou/slack-backup-proj",
    demo: "https://youtu.be/ApK3-rL0SLU",
    videos: [
      {
        title:
          "This video demonstrates the Slack Message Archive app's functionality, jumping to today, yesterday, or a specific day.",
        url: "https://www.youtube.com/embed/ApK3-rL0SLU?si=_8lk64_dWp9Gvxtf",
      },
    ],
    images: [
      "img/slackmsg/entirescreen.png",
      "img/slackmsg/network.png",
      "img/slackmsg/calendar.png",
    ],
    repoStatus: "public",
  },

  {
    id: "Education Dashboard",
    team: true,
    slug: "edudash",
    context: "Team Project at Tamwood Careers College",
    period: "Dec 2022 – Jan 2023",
    categories: ["Access Control"],
    desc: "Role-based system for admins, teachers, and students to manage courses and grades with full CRUD operations and secure RBAC.",
    tech: ["PHP", "MySQL", "RBAC"],
    techs: "HTML, CSS, JavaScript, React, PHP, SQL, MySQL, Bootstrap",
    contributions: [
      "Frontend Lead",
      "Worked in a 6-member team to develop a user role-based system (admin, teacher, and student) with CRUD operations, allowing admin to register new students, teachers, and courses.",
      "Implemented features for teachers to evaluate student grade and provide feedback, while students can access their marks and feedback.",
    ],
    img: "img/edudash/login.png",
    images: [
      "img/edudash/login.png",
      "img/edudash/rbac.png",
      "img/edudash/adminpage.png",
      "img/edudash/editstudent.png",
      "img/edudash/addgrade.png",
      "img/edudash/phpMyAdmin.png",
    ],
    pdf: `${import.meta.env.BASE_URL}docs/Beavers_PHP_Education_Dashboard.pdf`,
    repo: "https://github.com/LuhPaglia/final-project-beavers",
    demo: null,
  },
];

export const EDUCATION = [
  {
    institution: "British Columbia Institute of Technology",
    img: "img/bcit_logo.jpeg",
    degree: "Computer Systems Technology Diploma — Cloud Computing Option",
    period: "Sep 2024 — Expected Dec 2026",
    location: "Vancouver, BC (Downtown Campus)",
    cgpa: "CGPA: 92/100",
    status: "Final Semester Completed (Awaiting Graduation Confirmation)",
    leader: true,
    courses: [
      "DevOps Engineering (98/100)",
      "Cloud Computing Platforms (97/100)",
      "Serverless Computing & Microservices (96/100)",
      "Internet Software Architecture (95/100)",
      "Intro to Operating Systems (94/100)",
      "Object-Oriented Programming 2 (94/100)",
      "Intro to Data Communications (92/100)",
      "Algorithm Analysis and Design (92/100)",
      "Applied Probability & Statistics (98/100)",
      "Computer Organization/Architecture (99/100)",
      "Relational Database Systems (91/100)",
      "Web Development 2 (100/100)",
      "Mobile Dev with Android Tech (97/100)",
      "Projects Practicum 2 (96/100)",
    ],
  },
  {
    institution: "Tamwood Careers College",
    img: "img/tamwood_careers_college_logo.jpeg",
    degree: "Web Development Certificate",
    period: "Aug 2022 — Jun 2023",
    location: "Vancouver, BC",
    cgpa: "CGPA: 97/100",
    status: "Graduated with Distinction",
    leader: false,
    courses: [
      "JavaScript for Web Developers 2 (97.81/100)",
      "Introduction to Back-End Web Development: PHP (95.58/100)",
      "Introduction to Content Management Systems with Wordpress (98.68/100)",
      "Fundamentals of Front End Web Development and HTML (99/100)",
      "Fundamentals of CSS, Preprocessors, Frameworks, & Version Control Systems (97/100)",
    ],
  },
];

export const LEADERSHIP_EXPERIENCE = [
  {
    organization: "BCIT Women in Computing (WiC)",
    img: "img/bcit_women_in_computing_logo.jpeg",
    totalDuration: "Mar 2025 - Aug 2026",
    roles: [
      {
        title: "President",
        period: "Sep 2025 – Aug 2026",
        location: "",
        details: [
          {
            text: "Hosted the 2026 Winter SAP Vancouver company tour & panel.",
            linkText: "View Post →",
            url: "https://www.instagram.com/p/DV_4VFTksmC/",
          },
          {
            text: "Hosted the 2026 Winter Skybox Labs company tour & panel.",
            linkText: "View Post →",
            url: "https://www.instagram.com/p/DVhXDkzD5gw",
          },
          {
            text: "Guided managing Gmail Inbox and Google Drive to new executives.",
          },
          { text: "Onboarded new executives to their responsibilities." },
          { text: "Recruited 2026 winter executives." },
          {
            text: "Hosted the 2026 Winter Meet and Greet.",
            linkText: "View Post →",
            url: "https://www.instagram.com/p/DUGin5Cj4MU",
          },
        ],
      },
      {
        title: "VP Treasurer",
        // subtitle: "(VP Treasurer)",
        period: "Mar 2025 – Sep 2025",
        // location: "Vancouver, British Columbia, Canada",
        details: ["Hosted the 2025 Fall Meet and Greet."],
      },
    ],
  },
];

export const CERTIFICATIONS = [
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    img: "img/comptia_logo.jpeg",
    issued: "Issued Jul 2026",
    expires: "Expires Jul 2029",
    credentialId: "COMP001022930277",
    url: `${import.meta.env.BASE_URL}docs/CompTIA-Security.pdf`,
    credlyUrl:
      "https://www.credly.com/badges/085bcc5f-9e53-435a-83d2-f130fb4432c0/public_url",
  },
  {
    name: "ISC2 CC Certified in Cybersecurity",
    issuer: "ISC2",
    img: "img/isc2-logo.jpeg",
    issued: "Issued Dec 2025",
    expires: "Expires Dec 2028",
    credentialId: "3106380",
    url: `${import.meta.env.BASE_URL}docs/isc2cc.pdf`,
    credlyUrl:
      "https://www.credly.com/badges/0cf2ef6b-4072-402e-b9bf-79c602ec7d16/public_url",
  },
];

export const ABOUT = {
  heading: "A Little Bit About Me..",
  // img: "img/me.png",
  paragraphs: [
    "Hello, it’s Shinyoung You. Thanks for visiting! On my website, you can check all my work in cybersecurity, networking, cloud engineering, and secure web/mobile application development, which I’m really into and have been building over the past 3 years through school projects and independent initiatives.",
    "I have a software development educational background dating back to 2022. After completing my SOC Analyst Co-op at Vancity Credit Union in December 2025, I expanded my focus into networking and cybersecurity. As a result, I earned my CompTIA Security+ (July 2026) and ISC2 CC (December 2025) certifications. Currently, I am in my final semester of the Computer Systems Technology program (specialized in Cloud Computing) at BCIT.",
    "Hobby-wise, I’m a big fan of listening to house music while I work. Here is a playlist I really like: ",
  ],
  signoff: "Hope you find it interesting :)",
};
