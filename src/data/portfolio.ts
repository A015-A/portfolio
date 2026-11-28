// Each project card opens its `repo` link in a new tab.
export const GITHUB_PROFILE = "https://github.com/A015-A";
export const EMAIL = "kotaloaswini@gmail.com";
// Opens Gmail's compose screen for EMAIL instead of the device's mail app.
export const GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
export const LINKEDIN_PROFILE = "https://linkedin.com/in/kotaloaswini";

export const projects = [
  {
    title: "Automated Timetable Generation",
    description: "Generates clash-free class timetables automatically from courses, faculty and room constraints.",
    tags: ["Python", "Algorithms", "Scheduling"],
    repo: GITHUB_PROFILE,
  },
  {
    title: "Monolithic to Microservices Conversion Tool",
    description: "Analyses a monolithic codebase and suggests service boundaries for a microservices architecture.",
    tags: ["Java", "Architecture", "Analysis"],
    repo: GITHUB_PROFILE,
  },
  {
    title: "City Traffic Signal Simulation",
    description: "Simulates city intersections to study and optimise traffic signal timings.",
    tags: ["Python", "Simulation", "Data"],
    repo: GITHUB_PROFILE,
  },
  {
    title: "Personal Portfolio Website",
    description: "This portfolio — a showcase of my education, skills, projects and achievements.",
    tags: ["HTML", "CSS", "React"],
    repo: "https://github.com/A015-A/A015-A",
  },
];

export const certifications = [
  { title: "Data Analytics Essentials", by: "CISCO", url: "https://ude.my/UC-65c49b3f-adf8-49d3-8a9f-7fff4258a21f" },
  { title: "Citizen Data Science using Python", by: "Infosys", url: "https://ude.my/UC-65c49b3f-adf8-49d3-8a9f-7fff4258a21f" },
  { title: "Artificial Intelligence and Machine Learning", by: "Aqua Menz Automation", url: "https://ude.my/UC-1d2802e9-9d9c-4298-8544-f98015cb603e" },
  { title: "Fundamentals of AI and ML", by: "Infosys", url: "https://ude.my/UC-8ce1abce-7b42-4914-b5a1-8ebd60ba8e0b" },
  { title: "Complete SQL Bootcamp", by: "Udemy" },
  { title: "Python Django ML Guide", by: "Udemy" },
  { title: "Java Programming", by: "Udemy" },
  { title: "Microsoft Excel", by: "Completed during training" },
  { title: "Complete Data Science, ML, Deep Learning & NLP Bootcamp", by: "Udemy · 2025" },
];

export const skills = [
  { group: "Programming Languages", items: ["Python", "Java", "SQL"] },
  { group: "Data Science & ML", items: ["Data Preprocessing", "Data Visualization", "Feature Engineering", "Statistical Analysis", "Machine Learning"] },
  { group: "Libraries & Tools", items: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn", "Jupyter Notebook"] },
  { group: "Web & Other", items: ["HTML & CSS", "Git & GitHub", "MySQL", "Power BI", "Microsoft Excel"] },
];

// Set to "/resume.pdf" once the resume file is added to public/.
export const RESUME_URL: string | null = "/Kotalo_Aswini_Resume.pdf";
