import type { IconType } from 'react-icons';
import { FaBook, FaCar, FaHeartbeat, FaMusic, FaChalkboardTeacher, FaSearch, FaShieldAlt, FaEnvelopeOpenText, FaHospital, FaSitemap, FaLayerGroup, FaBookOpen, FaBell, FaClipboardList, FaBoxes, FaTools, FaTasks, FaMobileAlt, FaGamepad } from 'react-icons/fa';
export interface PersonalData {
  name: string;
  title: string;
  introduction: string;
  /** Short label/value facts shown beside the About paragraph. */
  aboutFacts: { label: string; value: string }[];
  /** Public CV. Must be the copy without the phone number — this file is public. */
  cvUrl: string;
  education: {
    school: string;
    degree: string;
    period: string;
    location?: string;
    stream?: string;
    description: string;
    resultsPdf?: string;
  }[];
  sports: {
    name: string;
    achievements: string;
    duration: string;
    years?: string;
  }[];
  clubs: {
    name: string;
    organization: string;
    role: string;
    period: string;
    highlights: string[];
  }[];
  socialLinks: {
    platform: string;
    url: string;
    icon: string;
  }[];
}

export interface ProjectMedia {
  type: 'image' | 'video';
  url: string;
  caption: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  icon: IconType;
  /** Leave out when the source should not be linked; the button is then hidden. */
  githubUrl?: string;
  additionalGithubUrls?: string[];
  /** The repo is private, so it 404s for visitors: the modal says so instead of linking. */
  privateRepo?: boolean;
  /** The deployed app, when there is one. */
  liveUrl?: string;
  media: ProjectMedia[];
}

export const personalData: PersonalData = {
  name: "Lochana Kavindu Dahanayake",
  title: "Student | Developer | Tinkerer",
  introduction: "Software engineering undergraduate at SLIIT, Sri Lanka. Most of the time, it's about exploring creative or fun little ideas and turning them into working projects, or making tools that make everyday life a bit easier. The work usually spans the full stack, with AI or security projects on the side sometimes. Prefers things organised, well thought out and done properly, and is always keen to learn something new, especially through hands-on work and from people with more experience.",
  aboutFacts: [
    { label: "Studying at", value: "Sri Lanka Institute of Information Technology (SLIIT)" },
    { label: "Specializing in", value: "BSc (Hons) in Software Engineering" },
    { label: "Dean's List", value: "Y2S2 and Y3S1" },
  ],
  cvUrl: "/Lochana_Dahanayake_CV.pdf",
  education: [
    {
      school: "D.S. Senanayake College",
      degree: "Advanced Level (A/L)",
      period: "2022",
      location: "Colombo 7, Sri Lanka",
      stream: "Commerce Stream",
      description: "Completed the Advanced Level examinations in the Commerce stream, which gave me a grounding in business and economics before I moved into software."
    },
    {
      school: "SLIIT (Sri Lanka Institute of Information Technology)",
      degree: "BSc (Hons) in Information Technology, Specializing in Software Engineering",
      period: "2024 - Present",
      location: "Sri Lanka",
      description: "Third-year undergraduate. Coursework so far has covered data structures and algorithms, object-oriented programming, databases, operating systems, AI and machine learning, and web and mobile development, alongside several team projects, some of which are listed below.",
      resultsPdf: "/results.pdf"
    }
  ],
  sports: [
    {
      name: "Swimming",
      achievements: "Competed at school sports meets and at the national level, representing my school in All Sri Lanka Inter-School Tournaments — two years of consistent training and preparation.",
      duration: "2 years",
      years: "2013 - 2014"
    },
    {
      name: "Cricket",
      achievements: "Played for the Under-13 A team and Under-15 C Team over a five-year period. Participating in numerous school cricket tournaments was a great experience in learning about teamwork, sportsmanship and sports skills.",
      duration: "5 years",
      years: "2015 - 2019"
    }
  ],
  clubs: [],
  socialLinks: [
    {
      platform: "Email",
      url: "mailto:lochdaha@gmail.com",
      icon: "mail"
    },
    {
      platform: "GitHub",
      url: "https://github.com/lochana-dahanayake",
      icon: "github"
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/lochana-dahanayake-211034372",
      icon: "linkedin"
    }
  ]
};

export const projectsData: Project[] = [
  {
    id: 17,
    title: "LankaAuto",
    description: "LankaAuto is a web app for an auto spare parts shop, with a public catalogue for customers and a separate area for staff. Customers who don't know the part number can describe the part or the vehicle to an AI assistant. The assistant uses RAG (retrieval-augmented generation) over the parts catalogue, so it searches by part number and by meaning first, and then answers only from the parts it found. Staff can use the same search to look up a part quickly while a customer is waiting. Nothing is sold online, and the project is still in development.",
    tags: ["TypeScript", "React", "Node.js", "PostgreSQL", "RAG", "AI Agents"],
    icon: FaTools,
    githubUrl: "https://github.com/lochana-dahanayake/LankaAuto",
    liveUrl: "https://lankaauto-frontend.vercel.app",
    media: []
  },
  {
    id: 18,
    title: "My-Notion",
    description: "My-Notion is a personal workspace for managing daily work, with tasks, events, a timetable and files in one place. Studying is also a main part of it, so there is an AI chat that can answer questions from the uploaded study materials. The chat runs on a few free models, including Gemini and GPT-OSS, and the model can be changed at any time. The main idea comes from Notion, but it's a different app, from the UI to how everything works. It was built for personal use with React, Node.js and MongoDB, so that any feature can be added or customised when it's needed.",
    tags: ["TypeScript", "React", "Node.js", "MongoDB", "Gemini", "GPT-OSS"],
    icon: FaTasks,
    githubUrl: "https://github.com/lochana-dahanayake/My-Notion",
    liveUrl: "https://my-notion-pearl.vercel.app",
    media: []
  },
  {
    id: 13,
    title: "Story-sim",
    description: "Story-sim turns one changed rule of reality into a short picture book. You type a \"what if\", like the moon being twice as close to Earth, and it checks it understood you before writing anything. Gemini then works out the knock-on effects of the rule and writes a 12-page story from the most interesting ones, and Cloudflare Workers AI draws a picture for every page. The first chapter fixes an art style that every later chapter reuses, so you can add another rule to the same world and the pictures still look like one book. Everything is kept in your browser, with no accounts and no server database.",
    tags: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Gemini", "Cloudflare Workers AI", "IndexedDB"],
    icon: FaBookOpen,
    githubUrl: "https://github.com/lochana-dahanayake/story-sim",
    liveUrl: "https://story-sim.vercel.app",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/278FYoei_fg', caption: 'Walkthrough: typing a rule, then reading the picture book it becomes.' },
    ]
  },
  {
    id: 14,
    title: "CourseWeb Notifications Filter",
    description: "SLIIT's CourseWeb shows every student the notifications for every group, campus and batch, so your own deadlines get buried among everyone else's. This browser extension reads each title, works out who it's meant for, and hides the ones that aren't for your group in the notification bell and the timeline, and the bell count only includes your own unread notifications. On module pages it greys other groups' activities out instead of hiding them, so you can still open anything. It never clicks, submits or marks anything as read. There's also a matching set of Outlook rules for the CourseWeb emails.",
    tags: ["JavaScript", "Browser Extension", "Manifest V3", "Outlook Rules"],
    icon: FaBell,
    githubUrl: "https://github.com/lochana-dahanayake/courseweb-notifications-filter",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/iwl-yqYkWDQ', caption: 'On the real CourseWeb: changing the sub-group, campus and batch, and the module page showing which lab link is yours.' },
    ]
  },
  {
    id: 12,
    title: "Tech Stack Advisor",
    description: "Tech Stack Advisor is the companion to Architecture Advisor. Once you know the shape of your system, it recommends the tools to build it with: a language, a frontend, a backend, a database and hosting that work together. You answer a few questions about the project, the team and the budget, and a fixed set of rules built from published books, official docs and developer surveys ranks the options with scores and reasons you can see. Every fact carries its source and the date it was checked, and the same answers always give the same result. An AI model then explains the stack in plain words and can only nudge a few scores a little; the app works fully with the AI turned off.",
    tags: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Vitest", "Playwright", "AI"],
    icon: FaLayerGroup,
    githubUrl: "https://github.com/lochana-dahanayake/tech-stack-advisor",
    liveUrl: "https://tech-stack-advisor-one.vercel.app",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/B5gsfuyz2Ac', caption: 'Walkthrough: from the questions to a recommended stack with its AI explanation.' },
    ]
  },
  {
    id: 11,
    title: "Architecture Advisor",
    description: "Architecture Advisor is a free web app that helps you pick a software architectural style for a system you're planning. You describe what matters to you, like scalability, cost or how fast the team needs to ship, and it ranks 13 styles with scores you can see. The ranking comes from a fixed set of rules built on published architecture books, so the same answers always give the same result. An AI model then writes a plain explanation and can only nudge each score a little, and the app still works fully if the AI is turned off.",
    tags: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Vitest", "AI"],
    icon: FaSitemap,
    githubUrl: "https://github.com/lochana-dahanayake/architecture-advisor",
    liveUrl: "https://architecture-advisor-pink.vercel.app",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/fHSjsP3lNMc', caption: 'Walkthrough: describing a project and comparing the ranked architecture styles.' },
    ]
  },
  {
    id: 10,
    title: "CareLanka Hospital Management System",
    description: "CareLanka is our group project for the Year 3 Semester 1 SE3090 module. It brings four parts of a hospital (emergency, staff, equipment and patients) into one system, and each part has its own AI agent. The agents run a step-by-step loop we wrote ourselves in C# on top of Google Gemini: they look up live hospital data through a short list of read-only tools, weigh the options and draft a suggestion, like which ambulance to send or how to reply to a patient. They can never change records themselves. Fixed rules check every suggestion twice, a person approves it before anything happens, and if Gemini is down the agents fall back to plain rules. I built the patient part, including its agent that drafts replies to patient messages for a doctor or nurse to review. Staff use a React website, patients and ambulance crews use a Flutter phone app, and both talk to one shared .NET backend.",
    tags: ["AI Agents", "Gemini", "C#", ".NET", "React", "Flutter", "PostgreSQL"],
    icon: FaHospital,
    githubUrl: "https://github.com/lochana-dahanayake/carelanka",
    // The API, not the website: it shows Render's loading page while it wakes, then redirects to carelanka.vercel.app.
    liveUrl: "https://carelanka-api.onrender.com",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/O3VtEQj4WMc', caption: 'Walkthrough of CareLanka across the staff website and the phone app.' },
    ]
  },
  {
    id: 15,
    title: "Complaint Management System",
    description: "This is a group project: a complaint management system that several companies share. Customers and employees file complaints against a company and attach evidence, the super admin reviews each one and assigns it to an admin, and the case then moves through departments to a resolution, with chat and internal notes along the way. Customers, employees, company admins, department users, admins and the super admin each get their own portal and only see what their role allows. The live demo starts with sample data and resets whenever it restarts; you can sign in as the customer cust_kavindi (Customer@123) or an admin, admin_nimal (Admin@123).",
    tags: ["Java", "Spring Boot", "Spring Security", "MySQL", "JavaScript", "Bootstrap"],
    icon: FaClipboardList,
    githubUrl: "https://github.com/lochana-dahanayake/company-complaint-system",
    liveUrl: "https://company-complaint-system.onrender.com",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/HcOH_accfX4', caption: 'Walkthrough: a customer files a complaint, the super admin assigns it and an admin picks it up.' },
    ]
  },
  {
    id: 1,
    title: "Chapterly E-commerce Bookstore",
    description: "Chapterly is an online bookstore and the first full-stack app I built on my own. You can browse books, add them to a cart and check out. I hadn't learned databases yet, so data is kept in memory and in files, which limits what it can do. The point of the project was to learn how a frontend and a backend fit together and how to handle a user's actions from start to finish.",
    tags: ["Java", "Spring Boot", "Spring Security", "Thymeleaf", "Maven"],
    icon: FaBook,
    githubUrl: "https://github.com/lochana-dahanayake/Chapterly-Bookstore",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/7IeUJAgBgwY', caption: 'A full video walkthrough of the Chapterly Bookstore.' },
    ]
  },
  {
    id: 2,
    title: "Learn Mate System",
    description: "This is the project I built for the Year 2 Semester 1 SE2030 module. It's a simple management platform with separate dashboards for students, teachers, and admins. The main focus was on role-based access and actions, so each type of user only sees and does what they are allowed to inside the system. The live demo starts with sample classes and students and resets whenever it restarts; you can sign in as the admin, admin (Admin@12345), or a student, student1 (Student@123).",
    tags: ["Java", "Spring Boot", "Thymeleaf", "MySQL"],
    icon: FaChalkboardTeacher,
    githubUrl: "https://github.com/lochana-dahanayake/learn-mate-system",
    liveUrl: "https://learn-mate-system.onrender.com",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/B6u5wYHMLtw', caption: 'Full walkthrough showing role-based flows inside Learn Mate.' },
    ]
  },
  {
    id: 19,
    title: "Learn Mate Mobile",
    description: "This is the mobile version of the Learn Mate System, made as a group project. The idea is the same, with separate dashboards for students, teachers and admins, but it was built again as a phone app and some of the features were improved along the way.",
    tags: ["React Native", "Expo", "Node.js", "MongoDB"],
    icon: FaMobileAlt,
    githubUrl: "https://github.com/lochana-dahanayake/LearnMate-WMT",
    media: []
  },
  {
    id: 16,
    title: "Inventory Management System",
    description: "This was our group project for the OOP module: a web app for keeping track of stock. You add items with a quantity, price and expiry date, search them, sort them so the ones expiring soonest come first, and get alerts when stock runs low, along with simple reports and an analytics page. There's no database; everything is saved to text files, and the list of recently changed items runs on a stack we wrote ourselves. To try the live demo, sign up first; it starts with some sample stock and resets whenever it restarts.",
    tags: ["Java", "Servlets", "JSP", "Tomcat", "OOP"],
    icon: FaBoxes,
    githubUrl: "https://github.com/lochana-dahanayake/Inventory-Stock-Management-System",
    liveUrl: "https://ims-185-inventory.onrender.com",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/hYrp-8Ek4E8', caption: 'Walkthrough: signing up, adding an item, then search, sorting, alerts and reports.' },
    ]
  },
  {
    id: 3,
    title: "Car Brand Detection API",
    description: "An experiment in building and deploying a real-time AI service on my own. I trained a YOLOv5 model to recognise car brands on my laptop, then served it as a REST API with FastAPI. With a small dataset and limited hardware, the model isn't accurate enough for production use, but the whole pipeline works end to end: training the model, finding where it fails, and deploying it as a stable API.",
    tags: ["Python", "FastAPI", "YOLOv5", "PyTorch", "Computer Vision"],
    icon: FaCar,
    githubUrl: "https://github.com/lochana-dahanayake/car-brand-detection-API",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/XdOVrvLiZUE', caption: 'Live demo showing the API identifying car brands in real-time.' },
      { type: 'video', url: 'https://www.youtube.com/embed/-Wu_t6wKU9w', caption: 'Short video covering the 150-epoch model training workflow.' },
    ]
  },
  {
    id: 4,
    title: "AI Diabetes Prediction",
    description: "I built this in the second-year AIML module as my first full machine learning pipeline. A Random Forest model reached around 90% accuracy, but only after a lot of data cleaning, preprocessing and tuning with GridSearchCV; most of the work went into getting the dataset into a usable state before training.",
    tags: ["Python", "Machine Learning", "Scikit-learn", "Random Forest"],
    icon: FaHeartbeat,
    githubUrl: "https://github.com/lochana-dahanayake/AI-Diabetes-Prediction",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/UjL3vI7j3Bk', caption: 'Google Colab run-through from dataset upload to live predictions.' },
    ]
  },
  {
    id: 5,
    title: "Song Genre Classifier",
    description: "The goal was to classify songs into 10 genres. The final model reached about 65% accuracy and often confused similar genres such as rock and metal, so it isn't reliable. Working out why was the useful part: standard audio features don't carry enough to separate genres this subjective, and better results would need stronger feature engineering or a deep learning model.",
    tags: ["Python", "Machine Learning", "Streamlit", "Librosa", "Scikit-learn"],
    icon: FaMusic,
    githubUrl: "https://github.com/lochana-dahanayake/Song-GenreClassifier",
    privateRepo: true,
    media: [
      { type: 'video', url: 'https://youtube.com/embed/your-video-id', caption: 'A video showing the Streamlit app classifying different songs.' },
      { type: 'image', url: '/projects/genre-1.png', caption: 'The user interface of the genre classification app.' },
    ]
  },
  {
    id: 9,
    title: "Phish-Hawk",
    description: "Phish-Hawk checks a suspicious email and shows whether it is phishing. You paste the email or upload the file, and it highlights the exact words, sender details and links that give it away, explains each one, and says what to do next, even if you have already clicked.\nThe first version compared emails with a list of keywords and flagged too many normal ones. Now a fine-tuned language model judges the wording, and separate checks look at who really sent the email, where the links go and what is attached. Wording alone can only make an email \"suspicious\"; it takes a second reason to call it phishing. It can still be wrong, and false alarms on genuine account notices are its weakest point.\nThe web app is Java and Spring Boot, and the detection runs in a separate Python service. Emails you check are not stored. The live app sleeps when nobody is using it, so the first visit can take a minute or so to load.",
    tags: ["Java", "Spring Boot", "Python", "FastAPI", "ONNX", "Machine Learning", "Security"],
    icon: FaEnvelopeOpenText,
    githubUrl: "https://github.com/lochana-dahanayake/phish-hawk",
    liveUrl: "https://phish-hawk.onrender.com",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/qqxVkaZNigw', caption: 'Walkthrough: pasting a fake PayPal email, then uploading a normal password reset as a file.' },
    ]
  },
  {
    id: 7,
    title: "Lens Lock Metadata Tool",
    description: "Lens Lock shows what a photo gives away before you share it. It reads the hidden data in the file, such as the GPS position, the date, the camera and its serial number, rates the risk, and shows where the photo was taken on a map with the address and the weather at that moment. It also finds things photo viewers don't show, like old previews and data added after the end of the image. You can then download a clean copy with all of that removed and, for JPEG, PNG and WebP, no loss of quality. The live app sleeps when nobody is using it, so the first visit can take about a minute to load.",
    tags: ["Java", "Spring Boot", "React", "Tailwind CSS", "Privacy"],
    icon: FaShieldAlt,
    githubUrl: "https://github.com/lochana-dahanayake/lens-lock-metadata-tool",
    liveUrl: "https://lens-lock.onrender.com",
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/ivDIIbmsv9Q', caption: 'Walkthrough: reading the hidden data in a photo, finding its location on a map and making a clean copy.' },
    ]
  },
  {
    id: 20,
    title: "Cow Simulator",
    description: "A 3D browser game where you play as a cow, walk around the field, bother the neighbours and see what happens. It runs on Three.js, and the cow, the world and the sounds are all created by code instead of ready-made files. Only a fun project made in free time to try out an idea, not something meant to be shared or improved, and it's 100% AI generated.",
    tags: ["TypeScript", "Next.js", "Three.js", "AI Generated"],
    icon: FaGamepad,
    githubUrl: "https://github.com/lochana-dahanayake/cow-simulator",
    liveUrl: "https://cow-app-xi.vercel.app",
    media: []
  }
];
