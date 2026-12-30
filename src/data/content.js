// All the words and links on the site live here, so they are easy to edit.
// The API also serves the projects from this file (GET /api/projects).

export const profile = {
  name: "Sahil Gupta",
  location: "Chitwan, Nepal",
  email: "wgsahil007@gmail.com",
  phone: "+977-9845214115",
  github: "https://github.com/w-sahil007",
  cv: "/Sahil_Gupta_CV.pdf",
  portfolio: "https://portfolio-blush-one-91.vercel.app/",
  headline: "I build clean, user-focused web experiences.",
  intro: [
    "I'm Sahil Gupta from Chitwan, Nepal. I have completed the course duration of my BSc (Hons) Computer Systems Engineering at the International School of Management and Technology, and I'm awaiting my degree certificate.",
    "I'm interested in frontend development and enjoy creating clear, usable interfaces with HTML, CSS, JavaScript and React. My academic projects have also given me experience with Android application development and database-backed applications. I'm looking for an entry-level IT opportunity where I can keep learning and contribute to real projects.",
  ],
  status: "Open to frontend development opportunities and IT internships.",
};

export const projects = [
  {
    id: "ai-solutions",
    title: "AI-Solutions",
    summary: "A company website with an admin panel and an AI chatbot, live on the internet.",
    story:
      "It started as a university project for a fictional AI consultancy. I kept working on it after it was marked: I moved it to PostgreSQL, added a chatbot that answers from the site's own content, and deployed it.",
    highlights: [
      "PostgreSQL on Neon, with the same code running on SQLite locally",
      "Chatbot using the Groq API, with a keyword fallback if the AI is slow or unavailable",
      "Rate limiting on the chat and the forms, and the API key kept on the server",
      "A read-only demo admin so anyone can look around safely",
      "65 automated tests, run against a real Postgres as well",
    ],
    stack: ["Python", "Django", "PostgreSQL", "Groq API", "Vercel"],
    links: [
      { label: "Live demo", href: "https://ai-solutions-amber.vercel.app/" },
      { label: "Source code", href: "https://github.com/w-sahil007/ai-solutions" },
    ],
    demo: {
      note: "The demo admin is read-only. You can look at everything, and changes are blocked.",
      url: "https://ai-solutions-amber.vercel.app/admin-panel/login/",
      username: "demo",
      password: "demo-viewer-2026",
    },
  },
  {
    id: "petcare",
    title: "PetCare",
    summary: "An Android app for looking after pets: profiles, daily tasks, costs and places.",
    story:
      "A native Android app built in Java. Each pet has a profile, a care checklist and an expense log, and useful places like the vet can be tagged on a map.",
    highlights: [
      "Sign up, log in and password reset with Firebase Authentication",
      "Pet records and photos stored in Cloud Firestore",
      "Delegate a task or the whole checklist by text message, with the details filled in for you",
      "Expenses shown in a donut chart I drew as a custom view",
      "Map tagging with Google Maps and the device location",
    ],
    stack: ["Java", "Android Studio", "Firebase", "Google Maps"],
    links: [{ label: "Source code", href: "https://github.com/w-sahil007/PetCare-Android-App" }],
  },
];

export const skills = [
  { group: "Programming", items: ["JavaScript", "Python (Basic)", "Java (Basic)"] },
  { group: "Frontend", items: ["HTML", "CSS", "React.js"] },
  { group: "Databases", items: ["PostgreSQL (Basic)", "MongoDB (Basic)"] },
  { group: "Tools & technologies", items: ["Git", "GitHub", "Android Studio (Basic)", "Firebase (Basic)"] },
  { group: "Additional", items: ["UI/UX Design", "Application Testing", "Debugging"] },
];

export const about = [
  "My academic work has involved building an Android application, developing a website and working with relational databases. These projects helped me practise problem-solving, testing and turning requirements into working applications.",
  "At the moment, I'm focusing on strengthening my frontend development skills, especially JavaScript, React, HTML and CSS. I prefer learning by building projects and understanding the code I write.",
];
