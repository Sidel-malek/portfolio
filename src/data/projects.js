import neurevia from "../Assets/Projects/neurevia-home.jpg";
import daresni from "../Assets/Projects/daresni.png";
import studentValley from "../Assets/Projects/sv.png";
import foody from "../Assets/Projects/foody.jpg";

const projects = [
  {
    title: "NeurevIA",
    kind: "Medical decision support",
    year: "2025",
    image: neurevia,
    alt: "NeurevIA home page: AI-powered early detection for Alzheimer's and Parkinson's",
    summary:
      "A web platform that helps clinicians detect Alzheimer's and Parkinson's early, by combining medical imaging with clinical data.",
    points: [
      "Deep learning on images, machine learning on tabular records",
      "SHAP and LIME explanations shown with each prediction",
      "Patient-level data splits to prevent leakage",
    ],
    tech: ["Django", "Next.js", "PyTorch", "SHAP", "PostgreSQL"],
    links: [
      { label: "Open the app", href: "https://neurev-ia-frontend-kmka.vercel.app/" },
      { label: "Watch the demo", href: "https://www.youtube.com/watch?v=O6urjPtFnBQ" },
      { label: "Source code", href: "https://github.com/Sidel-malek/NeurevIA_frontend" },
    ],
  },
  {
    title: "Foody",
    kind: "Web application, personal project",
    image: foody,
    alt: "Foody home page with recipe search and meal planning",
    summary:
      "Foody helps people eat according to their goal. It calculates calorie needs, suggests suitable meals and prepares the week with its shopping list.",
    points: [
      "Search in French across 334,000 recipes written in English",
      "Program calculated from the user's profile and goal",
      "Weekly meals, shopping list, favorites and weight tracking",
      "Analysis of an ingredient list",
      "One-click demo, no sign-up",
    ],
    challenge:
      "The first version loaded heavy models at startup. A NumPy index replaces them, cutting memory use from about 500 MB to 100 MB.",
    tech: ["Python", "Flask", "NumPy", "SQLAlchemy", "SQLite", "HTML/CSS", "Docker", "Render"],
    links: [
      { label: "Try the demo", href: "https://foody-b6r3.onrender.com" },
      { label: "Source code", href: "https://github.com/Sidel-malek/Diet-system" },
    ],
    note: "The first load can take about a minute.",
  },
  {
    title: "Daresni",
    kind: "Online tutoring",
    year: "2024",
    image: daresni,
    alt: "Daresni home page",
    summary:
      "A distributed tutoring platform split into seven microservices, with a Next.js frontend.",
    points: [
      "Services written in Spring Boot and NestJS",
      "Asynchronous messaging with Kafka, synchronous calls over REST",
    ],
    tech: ["Spring Boot", "NestJS", "Kafka", "MongoDB", "Next.js"],
    links: [{ label: "Source code", href: "https://github.com/Sidel-malek/Daresni" }],
  },
  {
    title: "Student Valley",
    kind: "Academic project management",
    image: studentValley,
    alt: "Student Valley sign-in page",
    summary:
      "A platform for following student innovation projects in the One Degree, One Startup and One Degree, One Patent programs.",
    points: ["Structured project tracking", "Collaboration workflows for student teams"],
    tech: ["React", "TypeScript", "Django", "REST API", "PostgreSQL"],
    links: [{ label: "Source code", href: "https://github.com/Sidel-malek/Student-Valley" }],
  },
];

export default projects;
