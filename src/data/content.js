// All the words and links on the site live here, so they are easy to edit.
// The API also serves the projects from this file (GET /api/projects).

export const profile = {
  name: "Sahil Gupta",
  location: "Chitwan, Nepal",
  email: "wgsahil007@gmail.com",
  phone: "+977-9845214115",
  github: "https://github.com/w-sahil007",
  cv: "/Sahil_Gupta_CV.pdf",
  headline: "I build things that run end to end.",
  intro: [
    "I'm Sahil from Chitwan, Nepal. I've completed my BSc CSIT and I'm waiting for the degree certificate. I like projects where a database, a server and a screen all have to work together, because that is where most of the learning happens.",
    "My college work covered Django, Android and relational databases. Now I'm getting hands-on with React and Node, and I'm looking for a first internship where I can learn from a team and ship real work.",
  ],
  status: "Open to internships.",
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

export const layers = [
  { name: "Screen", tech: "React and Tailwind CSS" },
  { name: "Server", tech: "Node.js and Express" },
  { name: "Data", tech: "PostgreSQL and Firebase" },
];

export const skills = [
  { group: "Front end", items: ["JavaScript", "React", "HTML", "CSS", "Tailwind CSS"] },
  { group: "Back end", items: ["Node.js", "Express", "Python", "Django"] },
  { group: "Data", items: ["PostgreSQL", "SQL", "SQLite", "MongoDB", "Firebase Firestore"] },
  { group: "Tools", items: ["Git", "GitHub", "Android Studio", "Vercel", "AI coding tools"] },
];

export const about = [
  "I use AI coding tools in my day to day work, and I treat them like a fast but sometimes wrong colleague. I read what they write, test it, and only keep code I can explain.",
  "Testing is a habit I picked up on AI-Solutions. Bugs I found there became tests, so they could not quietly come back.",
];
