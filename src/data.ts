/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Define interfaces for strong TypeScript support

export interface SemesterSubject {
  code: string;
  name: string;
  credits: number;
}

export interface Semester {
  number: number;
  title: string;
  subjects: SemesterSubject[];
}

export interface Institution {
  name: string;
  location: string;
  isFeatured?: boolean;
  tagline?: string;
  description?: string;
  strengths?: string[];
  website?: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  badge: string;
}

export interface CareerProspect {
  title: string;
  role: string;
  description: string;
}

export interface SkillGained {
  category: string;
  description: string;
  bullets: string[];
}

export interface FAQ {
  question: string;
  answer: string;
}

// 1. Introduction Data
export const introData = {
  title: "Bachelor of Information and Communication Technology Education (BICTE)",
  degree: "4-Year Undergraduate Professional Degree (8 Semesters)",
  regulatedBy: "Tribhuvan University (TU), Faculty of Education (FoE)",
  creditHours: 138,
  ratio: "60% Practical : 40% Written Theory",
  overview: "The Bachelor of Information and Communication Technology Education (BICTE) is a specialized undergraduate professional degree in Nepal. The program is engineered specifically to bridge the gap between pure computer science engineering and modern pedagogical science. It balances structural programming languages, machine learning, and systems architecture with human learning psychologies and digital-era leadership to produce digital-age educators, instructional systems developers, and IT administrators.",
};

// 2. Key Benefits (Why BICTE is Best)
export const benefitsData: Benefit[] = [
  {
    id: "hybrid",
    title: "High-Value Hybrid Architecture",
    description: "Delivers competitive, industry-standard IT training (such as Python, Java, C++, and Cloud Computing) while building strong presentation, leadership, and teaching capabilities.",
    badge: "Unique Value",
  },
  {
    id: "edtech",
    title: "Modernized EdTech Framework",
    description: "Features cutting-edge additions like Digital Pedagogy & LMS, Artificial Intelligence in Education, and 21st Century Skills to stay ahead of classic IT programs.",
    badge: "Future-Ready",
  },
  {
    id: "affordability",
    title: "Exceptional Affordability",
    description: "Provides a comprehensive computing syllabus across 4 years at a fraction of the cost of standard B.Sc. CSIT, BIT, or BCA programs in Nepal, making high-quality tech education accessible.",
    badge: "High ROI",
  },
  {
    id: "practicum",
    title: "Mandatory Capstone & Practicum",
    description: "Pairs a 7th-semester hands-on Capstone Project with an intensive 8th-semester 6-credit Teaching Practicum for true field-readiness and professional maturity.",
    badge: "Field-Ready",
  },
  {
    id: "adaptability",
    title: "Dual Market Adaptability",
    description: "Graduates are not restricted to one sector; they can easily move between corporate software developer desks, school classrooms, and government education planning boards.",
    badge: "Career Flexibility",
  },
];

// 3. Qualifications & Eligibility
export const eligibilityData = {
  academicStreams: {
    title: "Academic Streams Allowed",
    description: "Open to students who have completed 10+2, PCL, or equivalent certifications from any stream (Science, Management, Humanities, or Education) recognized by the National Examination Board (NEB).",
  },
  gradeCutoff: {
    title: "Grade Cut-off",
    description: "Must secure a minimum of a D+ grade (or a cumulative 1.6 GPA / minimum C grade in older percentage models) in all subjects of Grades 11 and 12.",
  },
  entrancePathway: {
    title: "Entrance Pathway",
    description: "Candidates must clear the official Central Entrance Examination administered by the Tribhuvan University Faculty of Education. Admission is strictly prioritized by entrance merit rank.",
  },
};

// 4. Major Institutions offering BICTE in Nepal
export const institutionsData: Institution[] = [
  {
    name: "Aadikavi Bhanubhakta Campus",
    location: "Damauli, Tanahun",
    isFeatured: true,
    tagline: "Premier Institutional Highlight of Quality & EdTech Excellence",
    description: "Renowned for its dedicated ICT labs, student-centered digital pedagogy implementations, and active placement records in Western Nepal. It stands as a beacon of high educational standards, offering a highly modernized learning environment with experienced faculty members dedicated to the integration of pedagogy and cutting-edge technology.",
    strengths: [
      "State-of-the-art computer labs with high-speed internet",
      "Regular ICT workshops, training, and hackathons",
      "Excellent local school partnerships for direct internship placement",
      "Dedicated focus on LMS and E-learning systems deployment",
    ],
    website: "https://www.aadikavicampus.edu.np/",
  },
  {
    name: "Sanothimi Campus",
    location: "Bhaktapur",
    description: "The central hub for ICT education development under the Tribhuvan University Faculty of Education.",
  },
  {
    name: "Mahendra Ratna Campus",
    location: "Tahachal, Kathmandu",
    description: "A historic constituent campus situated in the capital, driving excellence in educational sciences.",
  },
  {
    name: "Birendra Multiple Campus",
    location: "Bharatpur, Chitwan",
    description: "A premier academic institution in central Nepal with outstanding science and technology departments.",
  },
  {
    name: "Sukuna Multiple Campus",
    location: "Kosi Haraincha, Morang",
    description: "A leading campus serving eastern Nepal with high-quality teacher training and IT courses.",
  },
  {
    name: "Janta Multiple Campus",
    location: "Itahari, Sunsari",
    description: "A highly progressive campus in Sunsari providing dynamic IT and educational opportunities.",
  },
  {
    name: "Butwal Multiple Campus",
    location: "Butwal, Rupandehi",
    description: "A strategic academic hub in the Lumbini province known for producing top-tier professionals.",
  },
  {
    name: "Surkhet Multiple Campus",
    location: "Birendranagar, Surkhet",
    description: "The primary learning institution in Karnali province driving technical and pedagogical education.",
  },
];

// 5. Official Re-structured Semester Curriculum
export const curriculumData: Semester[] = [
  {
    number: 1,
    title: "1st Semester",
    subjects: [
      { code: "Ed. 411", name: "Fundamental of Education", credits: 3 },
      { code: "ICT Ed. 415", name: "Introduction to Information Technology", credits: 3 },
      { code: "ICT Ed. 416", name: "Programming Concept with C", credits: 3 },
      { code: "Eng. Ed. 411", name: "English Language-I", credits: 3 },
      { code: "Nep. Ed. 411", name: "General Nepali-I / साधारण नेपाली-१", credits: 3 },
      { code: "Math Ed. 416", name: "Mathematics-I", credits: 3 },
    ],
  },
  {
    number: 2,
    title: "2nd Semester",
    subjects: [
      { code: "Ed. 422", name: "Developmental Psychology", credits: 3 },
      { code: "ICT Ed. 425", name: "Digital Logics", credits: 3 },
      { code: "ICT Ed. 426", name: "Object Oriented Programming with C++", credits: 3 },
      { code: "Eng. Ed. 421", name: "English Language-II", credits: 3 },
      { code: "Nep. Ed. 421", name: "General Nepali-II / साधारण नेपाली-२", credits: 3 },
      { code: "Math Ed. 426", name: "Mathematics-II", credits: 3 },
    ],
  },
  {
    number: 3,
    title: "3rd Semester",
    subjects: [
      { code: "Ed. 432", name: "Learning Psychology", credits: 3 },
      { code: "ICT Ed. 438", name: "21st Century Skills", credits: 3 },
      { code: "ICT Ed. 439", name: "Computer Architecture and Organization", credits: 3 },
      { code: "ICT Ed. 435", name: "Data Structure and Algorithm", credits: 3 },
      { code: "ICT Ed. 437", name: "Web Technology", credits: 3 },
      { code: "Math Ed. 436", name: "Probability and Statistics", credits: 3 },
    ],
  },
  {
    number: 4,
    title: "4th Semester",
    subjects: [
      { code: "Ed. 442", name: "Fundamentals of Curriculum", credits: 3 },
      { code: "ICT Ed. 444", name: "Educational Leadership in Digital Era", credits: 3 },
      { code: "ICT Ed. 447", name: "System Analysis and Design", credits: 3 },
      { code: "ICT Ed. 445", name: "Operating System", credits: 3 },
      { code: "ICT Ed. 446", name: "Database Management System", credits: 3 },
      { code: "Math Ed. 442", name: "Numerical Analysis", credits: 3 },
    ],
  },
  {
    number: 5,
    title: "5th Semester",
    subjects: [
      { code: "Ed. 452", name: "Assessment and Evaluation", credits: 3 },
      { code: "ICT Ed. 455", name: "Java Programming", credits: 3 },
      { code: "ICT Ed. 456", name: "Data Communication and Network", credits: 3 },
      { code: "ICT Ed. 457", name: "Software Engineering and Project Management", credits: 3 },
      { code: "Math Ed. 452", name: "Discrete Math", credits: 3 },
    ],
  },
  {
    number: 6,
    title: "6th Semester",
    subjects: [
      { code: "Ed. 462", name: "Research Methods in Education", credits: 3 },
      { code: "ICT Ed. 465", name: "Visual Programming with C#", credits: 3 },
      { code: "ICT Ed. 466", name: "Computer Graphics", credits: 3 },
      { code: "ICT Ed. 467", name: "Digital Pedagogy and LMS", credits: 3 },
      { code: "ICT Ed. 468", name: "Network and Information Security", credits: 3 },
    ],
  },
  {
    number: 7,
    title: "7th Semester",
    subjects: [
      { code: "Ed. 472", name: "Research Project", credits: 3 },
      { code: "ICT Ed. 477", name: "Python Programming", credits: 3 },
      { code: "ICT Ed. 478", name: "Teaching Method in ICT", credits: 3 },
      { code: "ICT Ed. 473", name: "Geographical Information System (GIS)", credits: 3 },
      { code: "ICT Ed. 474", name: "Multimedia", credits: 3 },
      { code: "ICT Ed. 479", name: "Capstone Project", credits: 3 },
    ],
  },
  {
    number: 8,
    title: "8th Semester",
    subjects: [
      { code: "ICT Ed. 482", name: "Artificial Intelligence in Education", credits: 3 },
      { code: "ICT Ed. 486", name: "System Administration using Linux", credits: 3 },
      { code: "Ed. 481", name: "Classroom Pedagogy", credits: 3 },
      { code: "ICT Ed. 484", name: "Big Data and Data Analysis", credits: 3 },
      { code: "ICT Ed. 483", name: "Cloud Computing", credits: 3 },
      { code: "ICT Ed. 487", name: "Teaching Practicum in ICT in Education", credits: 6 },
    ],
  },
];

// 6. Career Prospects
export const careerProspectsData: CareerProspect[] = [
  {
    title: "ICT Educator / Computer Faculty",
    role: "Secondary & Higher Secondary Level Faculty",
    description: "Teaching computer science options in high schools, National Examination Board (NEB) 11 & 12 IT curricula, or managing provincial IT training platforms.",
  },
  {
    title: "LMS Administrator / Coordinator",
    role: "EdTech Infrastructure Manager",
    description: "Deploying and managing modern Learning Management Systems (such as Moodle, Canvas, and MS Teams) for top-tier schools and collegiate academies in Nepal.",
  },
  {
    title: "Instructional Designer / EdTech Creator",
    role: "Digital Curriculum Architect",
    description: "Developing electronic curricula, script breakdowns, and multimedia assets for interactive e-learning startups and digital academy apps in South Asia.",
  },
  {
    title: "IT System & Network Administrator",
    role: "Enterprise Systems Operations",
    description: "Managing corporate servers, network security protocols, system configurations, and Linux environments for various business offices or government portals.",
  },
  {
    title: "Software / Web Developer",
    role: "Core Software Engineer",
    description: "Transitioning smoothly into general software industries leveraging robust conceptual skills in C, C++, Java, C#, database querying, and Python.",
  },
];

// 7. Gained Skills
export const skillsGainedData: SkillGained[] = [
  {
    category: "Full-Stack Computing Capabilities",
    description: "Deep procedural and object-oriented mastery across top engineering standards.",
    bullets: [
      "Procedural paradigm foundations with C",
      "Object-oriented design patterns with C++ & Java",
      "Modern application structures with C# (.NET)",
      "Advanced scripting, automation, and AI workflows using Python",
      "Data structure optimizations & Relational Database Design",
    ],
  },
  {
    category: "Cloud & Infrastructure Engineering",
    description: "Managing server-side operational environments and systems security.",
    bullets: [
      "Full Linux terminal mastery and Shell Scripting (Bash)",
      "Server orchestration, cloud virtualization (SaaS/PaaS models)",
      "Local Area Network setup and advanced routing configurations",
      "Information security hardening, cryptography, and risk auditing",
    ],
  },
  {
    category: "Modern Educational Methodologies",
    description: "Formulating instructional platforms and dynamic e-learning environments.",
    bullets: [
      "Custom LMS infrastructure configuration (Moodle / Canvas)",
      "Digital Pedagogical models & 21st-century micro-learning",
      "Spatial mapping and database overlays with GIS (Geographical Info Systems)",
      "Multimedia engineering, educational statistics, and assessment modules",
    ],
  },
];

// 8. FAQs
export const faqsData: FAQ[] = [
  {
    question: "Can BICTE graduates pursue traditional IT Master's degrees like an MIT, MCA, or MCIS?",
    answer: "Yes, absolutely! While an M.Ed. in ICT is the direct postgraduate continuation, BICTE graduates meet the credit criteria and technical requisites necessary to successfully join traditional post-graduate programs such as the Master of Information Technology (MIT), Master of Computer Applications (MCA), and Master of Computer Information Systems (MCIS) in both Nepalese and international universities."
  },
  {
    question: "Does studying BICTE automatically qualify me to receive a government teaching license in Nepal?",
    answer: "Yes! Because the program operates natively under the Faculty of Education, graduates complete the exact pedagogy credits and teaching hours required by the Teachers Service Commission (Shikshak Sewa Aayog - TSC). This makes you instantly eligible to sit for the secondary-level teaching licensing exams without requiring any secondary training diplomas."
  },
  {
    question: "How much of the latest re-structured syllabus is practical hands-on work versus written theory?",
    answer: "The program boasts a highly responsive 60:40 practical-to-theory ratio. Almost all core ICT units have dedicated physical lab requirements. In the seventh and eighth semesters, the curriculum transitions completely into hands-on delivery via the interactive Research Project, the Capstone Project, and the intensive 6-credit Teaching Practicum."
  }
];

// 9. Aadikavi Spotlight Data
export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatarColor: string;
}

export interface NonCreditCourse {
  title: string;
  duration: string;
  description: string;
  skills: string[];
}

export interface AadikaviDetails {
  whyAadikavi: {
    title: string;
    description: string;
    iconName: string;
  }[];
  careerPaths: {
    title: string;
    role: string;
    description: string;
    category: string;
  }[];
  nonCreditCourses: NonCreditCourse[];
  highlights: {
    title: string;
    description: string;
    imagePlaceholder: string;
  }[];
  testimonials: Testimonial[];
}

export const aadikaviDetailsData: AadikaviDetails = {
  whyAadikavi: [
    {
      title: "A Well-Rounded Course",
      description: "You learn ICT skills and teaching skills together, so you get a complete, well-rounded education, not just one or the other.",
      iconName: "GraduationCap"
    },
    {
      title: "Real Hands-On Practice",
      description: "You work on real projects and internships that give you real-world experience and make you more ready for a job.",
      iconName: "Laptop"
    },
    {
      title: "Teachers Who Know Their Field",
      description: "You learn from teachers and ICT experts who have deep, real experience in what they teach.",
      iconName: "Users"
    },
    {
      title: "Skills Employers Want",
      description: "You get skilled in in-demand areas like multimedia, cloud computing, and e-learning tools.",
      iconName: "Code"
    },
    {
      title: "Backed by Tribhuvan University",
      description: "Your degree carries the trust and recognition of Tribhuvan University, one of Nepal's most respected universities.",
      iconName: "Award"
    }
  ],
  careerPaths: [
    {
      title: "Secondary Computer Teacher",
      role: "Classroom Educator",
      description: "Lead computer science curricula in public and private secondary schools throughout Nepal.",
      category: "Education"
    },
    {
      title: "Higher Secondary IT Lecturer",
      role: "Collegiate Educator",
      description: "Teach Grade 11 & 12 Computer Science and provincial IT training courses.",
      category: "Education"
    },
    {
      title: "LMS Administrator",
      role: "EdTech Infrastructure",
      description: "Deploy, custom-theme, and coordinate systems like Moodle and Canvas for institutions.",
      category: "EdTech"
    },
    {
      title: "Instructional Designer",
      role: "Digital Curriculum",
      description: "Create video scripts, interactive learning content, and digital assessment tools.",
      category: "EdTech"
    },
    {
      title: "Junior Software Developer",
      role: "Core Programming",
      description: "Write code, design databases, and test systems using C, C++, Java, and Python.",
      category: "Software"
    },
    {
      title: "UI/UX Designer",
      role: "Interface Engineering",
      description: "Design mockups, wireframes, and intuitive user experiences using Figma.",
      category: "Software"
    },
    {
      title: "IT Support Specialist",
      role: "Enterprise Systems",
      description: "Configure networks, troubleshoot hardware, and secure campus IT infrastructures.",
      category: "IT Operations"
    },
    {
      title: "Network Administrator",
      role: "Infrastructure",
      description: "Manage local area networks, routers, firewalls, and server-side configurations.",
      category: "IT Operations"
    },
    {
      title: "Digital Pedagogy Consultant",
      role: "Institutional Strategy",
      description: "Advise educational institutes on moving classes online and digitizing resources.",
      category: "EdTech"
    },
    {
      title: "E-Learning Content Developer",
      role: "Creative Media",
      description: "Develop high-quality educational videos, animations, and graphic slides.",
      category: "Creative"
    },
    {
      title: "Database Assistant",
      role: "Data Management",
      description: "Maintain relational databases, optimize SQL queries, and manage local backups.",
      category: "Software"
    },
    {
      title: "Government ICT Officer",
      role: "Civil Service / Lok Sewa",
      description: "Administer government portal services and direct regional technology projects.",
      category: "Public Service"
    },
    {
      title: "STEM Lab Coordinator",
      role: "Interactive Lab",
      description: "Run school makerspaces, robotics clubs, and hands-on science activities.",
      category: "Education"
    },
    {
      title: "Educational QA Analyst",
      role: "Software Quality",
      description: "Test learning apps and school portals for usability, performance, and accessibility.",
      category: "Software"
    }
  ],
  nonCreditCourses: [
    {
      title: "Web Development (ReactJS and NodeJS)",
      duration: "Non-Credit Course",
      description: "Learn to build modern websites. ReactJS helps you design the pages users see, and NodeJS helps you build the backend that powers them.",
      skills: ["ReactJS", "NodeJS", "Full-Stack Basics"]
    },
    {
      title: "Content Creation",
      duration: "Non-Credit Course",
      description: "Learn scriptwriting, video editing, blogging, and basic SEO, so you can create content that people actually find and enjoy.",
      skills: ["Scriptwriting", "Video Editing", "Blogging", "SEO"]
    },
    {
      title: "Figma Design",
      duration: "Non-Credit Course",
      description: "Learn to design app and website interfaces using Figma, including wireframes and interactive prototypes.",
      skills: ["Figma", "Wireframes", "Prototyping", "UI/UX"]
    },
    {
      title: "Photoshop Essentials",
      duration: "Non-Credit Course",
      description: "Learn the basics of Adobe Photoshop, image editing, photo retouching, and creating visuals for personal or work projects.",
      skills: ["Photoshop", "Image Editing", "Graphic Design"]
    },
    {
      title: "IoT and Robotics",
      duration: "Non-Credit Course",
      description: "Learn to build smart devices (IoT) and get an introduction to robotics, programming, and automation.",
      skills: ["IoT", "Robotics", "Automation"]
    },
    {
      title: "PCB Designing",
      duration: "Non-Credit Course",
      description: "Learn the basics of electronics and how to design Printed Circuit Boards (PCBs) using standard industry tools.",
      skills: ["Electronics", "PCB Design", "Circuitry"]
    }
  ],
  highlights: [
    {
      title: "State-of-the-Art Computer Labs",
      description: "Equipped with high-performance workstations, modern development environments, and high-speed dedicated internet lines for coding, design, and simulation.",
      imagePlaceholder: "A high-tech classroom with multiple rows of computers, soft overhead lighting, and students coding."
    },
    {
      title: "Active Tech Club & Hackathons",
      description: "An active, student-led IT club organizing annual coding sprints, design challenges, robotics exhibitions, and external technology seminars.",
      imagePlaceholder: "An active campus lobby filled with students presenting hardware projects on tables, with banners and team posters."
    },
    {
      title: "Interactive Smart Classrooms",
      description: "Classrooms integrated with advanced projectors, digitizers, and Learning Management Systems (LMS) to train students in real digital pedagogy workflows.",
      imagePlaceholder: "A modern university lecture hall with an interactive whiteboard, spacious tables, and ambient lighting."
    }
  ],
  testimonials: [
    {
      quote: "The BICTE program at Aadikavi Bhanubhakta Campus has equipped me with the skills needed to thrive in both education and technology sectors. The hands-on learning approach is transformative.",
      author: "Kriptan Thapa",
      role: "Alumni",
      avatarColor: "bg-blue-600"
    },
    {
      quote: "This program has been a turning point in my career. It seamlessly integrates technology with pedagogy, offering a unique learning experience.",
      author: "Manoj Shrestha",
      role: "9th Semester Student",
      avatarColor: "bg-emerald-600"
    }
  ]
};

// ----------------------------------------------------------------------------
// Real data for Aadikavi Bhanubhakta Campus, rewritten in plain, everyday
// language (short sentences, no jargon) per your request. Numbers, rules,
// steps, and contact details below are the real ones you provided — nothing
// here is a placeholder anymore.
// ----------------------------------------------------------------------------

export interface ScholarshipTier {
  rank: string;
  amount: string;
}

export interface ScholarshipData {
  tiers: ScholarshipTier[];
  totalFundPerSemester: string;
  tieRule: string;
  externalOptions: string[];
  internalAward: string;
}

export const scholarshipData: ScholarshipData = {
  tiers: [
    { rank: "1st Rank", amount: "NPR 15,000" },
    { rank: "2nd Rank", amount: "NPR 10,000" },
    { rank: "3rd Rank", amount: "NPR 5,000" }
  ],
  totalFundPerSemester: "NPR 30,000",
  tieRule:
    "If two or more students share 1st rank, they split the NPR 15,000 equally. Same idea for 2nd rank and the NPR 10,000. When either of these ties happens, the 3rd rank prize isn't given out separately — instead, that leftover NPR 5,000 is shared fairly among the students who tied. This keeps things fair no matter how the rankings land.",
  externalOptions: [
    "Scholarships for sports, cultural events, and other extracurricular activities, offered by outside organizations.",
    "Merit-based or need-based scholarships from government or private institutions — you can apply based on your grades or your financial situation."
  ],
  internalAward:
    "Each year, the campus also gives out a Best Student Prize — not just for grades, but for leadership and contribution to campus life."
};

export interface AdmissionStep {
  step: number;
  title: string;
  description: string;
}

export const admissionProcessData: AdmissionStep[] = [
  {
    step: 1,
    title: "Take the Entrance Exam",
    description:
      "Everyone applying for BICTE takes an entrance exam run by Tribhuvan University. It covers general knowledge, logical reasoning, and basic IT skills. There's a fee set by the university to sit for it."
  },
  {
    step: 2,
    title: "Missed It? There's a Second Exam",
    description:
      "Couldn't make the first exam — illness, an emergency, anything unavoidable? You can take a second entrance exam instead, run by Tribhuvan University with the same syllabus and rules as the first."
  },
  {
    step: 3,
    title: "Wait for the Results",
    description:
      "Tribhuvan University announces the results. If you pass, you're eligible for admission into BICTE at Aadikavi Bhanubhakta Campus."
  },
  {
    step: 4,
    title: "Complete Admission Before the Deadline",
    description:
      "Once you pass, submit your documents, pay your fees, and finish registration before the deadline. Miss it, and your seat goes to a student from the second exam, or someone on the waiting list — so spots don't sit empty."
  },
  {
    step: 5,
    title: "You're Officially In",
    description:
      "Once everything is complete, you're enrolled and ready to start your first semester of BICTE."
  }
];

export interface ProgramObjectivesData {
  objectives: string[];
  scope: string;
  learningOutcomes: string[];
}

export const programObjectivesData: ProgramObjectivesData = {
  objectives: [
    "Learn programming, networking, databases, multimedia, and other core ICT skills.",
    "Learn how to use ICT tools in real classroom teaching.",
    "Learn to use technology responsibly in schools and educational settings.",
    "Work on projects, research, and hands-on practicum training.",
    "Get ready for jobs in both education and technology."
  ],
  scope:
    "BICTE at Aadikavi covers two things at once: ICT (computers and technology) and education (teaching and learning) — so it's for people who want to work with digital tools and teaching methods, not just study computers on their own. On top of the regular university courses, this campus also offers extra non-credit classes like web development, content creation, design, IoT, robotics, and PCB design. That gives students a wider set of skills than a classroom-only course would.",
  learningOutcomes: [
    "Understand ICT and education together, not as two separate things.",
    "Use programming, databases, and networking in real academic work.",
    "Apply digital teaching methods in the classroom.",
    "Complete research, a capstone project, and hands-on practicum training.",
    "Explore extra topics like GIS, multimedia, cloud computing, or big data as electives."
  ]
};

export interface CampusContactData {
  email: string;
  phones: string[];
  website: string;
  address: string;
}

export const campusContactData: CampusContactData = {
  // NOTE: your source lists this as "aadkivaicampus" (letters swapped from
  // "aadikavi"), which differs from the email used elsewhere in earlier data
  // ("aadikavicampus"). Using what you provided as the real data — please
  // confirm this isn't a typo on the source page before publishing.
  email: "info@aadkivaicampus.edu.np",
  phones: ["+977-9841154498", "+977-65-590096", "+977-65-563946", "+977-65-590196"],
  website: "https://aadikavicampus.edu.np",
  address: "Byas Municipality-1, Bigyanchaur, Bhadgaun Damauli, Tanahun, Gandaki, Nepal"
};