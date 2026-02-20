// Tamil Nadu State Board (Samacheer Kalvi) - representative syllabus structure
// Grades 1-12 with subjects and lessons

export type Lesson = { id: string; name: string };
export type Subject = { id: string; name: string; lessons: Lesson[] };
export type GradeSyllabus = { grade: number; subjects: Subject[] };

const primarySubjects = (grade: number): Subject[] => [
  {
    id: `tamil-${grade}`,
    name: "Tamil",
    lessons: [
      { id: `tamil-${grade}-1`, name: "அறிமுகம் மற்றும் அடிப்படை எழுத்துகள்" },
      { id: `tamil-${grade}-2`, name: "சொற்கள் மற்றும் வாக்கியங்கள்" },
      { id: `tamil-${grade}-3`, name: "கதைகள் மற்றும் பாடல்கள்" },
      { id: `tamil-${grade}-4`, name: "படித்தல் மற்றும் எழுதுதல்" },
      { id: `tamil-${grade}-5`, name: "இலக்கண அடிப்படைகள்" },
    ],
  },
  {
    id: `english-${grade}`,
    name: "English",
    lessons: [
      { id: `english-${grade}-1`, name: "Alphabet and Basic Words" },
      { id: `english-${grade}-2`, name: "Simple Sentences" },
      { id: `english-${grade}-3`, name: "Stories and Rhymes" },
      { id: `english-${grade}-4`, name: "Reading and Writing" },
      { id: `english-${grade}-5`, name: "Grammar Basics" },
    ],
  },
  {
    id: `maths-${grade}`,
    name: "Mathematics",
    lessons: [
      { id: `maths-${grade}-1`, name: "Numbers and Counting" },
      { id: `maths-${grade}-2`, name: "Addition and Subtraction" },
      { id: `maths-${grade}-3`, name: "Shapes and Patterns" },
      { id: `maths-${grade}-4`, name: "Measurement" },
      { id: `maths-${grade}-5`, name: "Simple Multiplication" },
    ],
  },
  {
    id: `evs-${grade}`,
    name: "Environmental Science",
    lessons: [
      { id: `evs-${grade}-1`, name: "My Family and Home" },
      { id: `evs-${grade}-2`, name: "Plants and Animals" },
      { id: `evs-${grade}-3`, name: "Food and Health" },
      { id: `evs-${grade}-4`, name: "Water and Air" },
      { id: `evs-${grade}-5`, name: "Our Environment" },
    ],
  },
];

const middleSubjects = (grade: number): Subject[] => [
  {
    id: `tamil-${grade}`,
    name: "Tamil",
    lessons: [
      { id: `tamil-${grade}-1`, name: "இலக்கியம் - பகுதி 1" },
      { id: `tamil-${grade}-2`, name: "இலக்கியம் - பகுதி 2" },
      { id: `tamil-${grade}-3`, name: "இலக்கணம்" },
      { id: `tamil-${grade}-4`, name: "எழுத்து பயிற்சி" },
      { id: `tamil-${grade}-5`, name: "படைப்பு இலக்கியம்" },
    ],
  },
  {
    id: `english-${grade}`,
    name: "English",
    lessons: [
      { id: `english-${grade}-1`, name: "Prose" },
      { id: `english-${grade}-2`, name: "Poetry" },
      { id: `english-${grade}-3`, name: "Grammar and Composition" },
      { id: `english-${grade}-4`, name: "Supplementary Reader" },
      { id: `english-${grade}-5`, name: "Writing Skills" },
    ],
  },
  {
    id: `maths-${grade}`,
    name: "Mathematics",
    lessons: [
      { id: `maths-${grade}-1`, name: "Number System" },
      { id: `maths-${grade}-2`, name: "Algebra - Introduction" },
      { id: `maths-${grade}-3`, name: "Geometry" },
      { id: `maths-${grade}-4`, name: "Mensuration" },
      { id: `maths-${grade}-5`, name: "Data Handling" },
    ],
  },
  {
    id: `science-${grade}`,
    name: "Science",
    lessons: [
      { id: `science-${grade}-1`, name: "Living World" },
      { id: `science-${grade}-2`, name: "Matter and Materials" },
      { id: `science-${grade}-3`, name: "Force and Energy" },
      { id: `science-${grade}-4`, name: "Our Environment" },
      { id: `science-${grade}-5`, name: "Health and Hygiene" },
    ],
  },
  {
    id: `social-${grade}`,
    name: "Social Science",
    lessons: [
      { id: `social-${grade}-1`, name: "History" },
      { id: `social-${grade}-2`, name: "Geography" },
      { id: `social-${grade}-3`, name: "Civics" },
      { id: `social-${grade}-4`, name: "Economics" },
      { id: `social-${grade}-5`, name: "Map Skills" },
    ],
  },
];

const highSchoolSubjects = (grade: number): Subject[] => [
  {
    id: `tamil-${grade}`,
    name: "Tamil",
    lessons: [
      { id: `tamil-${grade}-1`, name: "இலக்கிய வரலாறு" },
      { id: `tamil-${grade}-2`, name: "சங்க இலக்கியம்" },
      { id: `tamil-${grade}-3`, name: "இலக்கணம் மற்றும் பயன்பாடு" },
      { id: `tamil-${grade}-4`, name: "நடை - கட்டுரை" },
      { id: `tamil-${grade}-5`, name: "பாடல் மற்றும் கவிதை" },
    ],
  },
  {
    id: `english-${grade}`,
    name: "English",
    lessons: [
      { id: `english-${grade}-1`, name: "Prose - Main Course" },
      { id: `english-${grade}-2`, name: "Poetry" },
      { id: `english-${grade}-3`, name: "Grammar and Vocabulary" },
      { id: `english-${grade}-4`, name: "Supplementary Reader" },
      { id: `english-${grade}-5`, name: "Writing - Essay and Letter" },
    ],
  },
  {
    id: `maths-${grade}`,
    name: "Mathematics",
    lessons: [
      { id: `maths-${grade}-1`, name: "Algebra" },
      { id: `maths-${grade}-2`, name: "Geometry" },
      { id: `maths-${grade}-3`, name: "Trigonometry" },
      { id: `maths-${grade}-4`, name: "Statistics" },
      { id: `maths-${grade}-5`, name: "Coordinate Geometry" },
    ],
  },
  {
    id: `science-${grade}`,
    name: "Science",
    lessons: [
      { id: `science-${grade}-1`, name: "Physics" },
      { id: `science-${grade}-2`, name: "Chemistry" },
      { id: `science-${grade}-3`, name: "Biology" },
      { id: `science-${grade}-4`, name: "Practical Skills" },
      { id: `science-${grade}-5`, name: "Applied Science" },
    ],
  },
  {
    id: `social-${grade}`,
    name: "Social Science",
    lessons: [
      { id: `social-${grade}-1`, name: "History - India and World" },
      { id: `social-${grade}-2`, name: "Geography" },
      { id: `social-${grade}-3`, name: "Civics - Indian Constitution" },
      { id: `social-${grade}-4`, name: "Economics" },
      { id: `social-${grade}-5`, name: "Disaster Management" },
    ],
  },
];

const hscScienceSubjects = (grade: number): Subject[] => [
  {
    id: `tamil-${grade}`,
    name: "Tamil",
    lessons: [
      { id: `tamil-${grade}-1`, name: "இலக்கியம் - முதல் பகுதி" },
      { id: `tamil-${grade}-2`, name: "இலக்கியம் - இரண்டாம் பகுதி" },
      { id: `tamil-${grade}-3`, name: "இலக்கணம்" },
      { id: `tamil-${grade}-4`, name: "நடை" },
      { id: `tamil-${grade}-5`, name: "படைப்பிலக்கியம்" },
    ],
  },
  {
    id: `english-${grade}`,
    name: "English",
    lessons: [
      { id: `english-${grade}-1`, name: "Flamingo - Prose" },
      { id: `english-${grade}-2`, name: "Flamingo - Poetry" },
      { id: `english-${grade}-3`, name: "Vistas - Supplementary" },
      { id: `english-${grade}-4`, name: "Grammar" },
      { id: `english-${grade}-5`, name: "Writing Skills" },
    ],
  },
  {
    id: `maths-${grade}`,
    name: "Mathematics",
    lessons: [
      { id: `maths-${grade}-1`, name: "Relations and Functions" },
      { id: `maths-${grade}-2`, name: "Algebra" },
      { id: `maths-${grade}-3`, name: "Calculus" },
      { id: `maths-${grade}-4`, name: "Vector Algebra" },
      { id: `maths-${grade}-5`, name: "Linear Programming" },
    ],
  },
  {
    id: `physics-${grade}`,
    name: "Physics",
    lessons: [
      { id: `physics-${grade}-1`, name: "Units and Measurements" },
      { id: `physics-${grade}-2`, name: "Mechanics" },
      { id: `physics-${grade}-3`, name: "Electrodynamics" },
      { id: `physics-${grade}-4`, name: "Optics" },
      { id: `physics-${grade}-5`, name: "Modern Physics" },
    ],
  },
  {
    id: `chemistry-${grade}`,
    name: "Chemistry",
    lessons: [
      { id: `chemistry-${grade}-1`, name: "Basic Concepts" },
      { id: `chemistry-${grade}-2`, name: "Organic Chemistry" },
      { id: `chemistry-${grade}-3`, name: "Inorganic Chemistry" },
      { id: `chemistry-${grade}-4`, name: "Physical Chemistry" },
      { id: `chemistry-${grade}-5`, name: "Practical Chemistry" },
    ],
  },
  {
    id: `biology-${grade}`,
    name: "Biology",
    lessons: [
      { id: `biology-${grade}-1`, name: "Diversity of Living World" },
      { id: `biology-${grade}-2`, name: "Structural Organisation" },
      { id: `biology-${grade}-3`, name: "Cell and Molecular Biology" },
      { id: `biology-${grade}-4`, name: "Genetics" },
      { id: `biology-${grade}-5`, name: "Ecology" },
    ],
  },
];

const hscCommerceSubjects = (grade: number): Subject[] => [
  {
    id: `tamil-${grade}`,
    name: "Tamil",
    lessons: [
      { id: `tamil-${grade}-1`, name: "இலக்கியம் - முதல் பகுதி" },
      { id: `tamil-${grade}-2`, name: "இலக்கியம் - இரண்டாம் பகுதி" },
      { id: `tamil-${grade}-3`, name: "இலக்கணம்" },
      { id: `tamil-${grade}-4`, name: "நடை" },
      { id: `tamil-${grade}-5`, name: "படைப்பிலக்கியம்" },
    ],
  },
  {
    id: `english-${grade}`,
    name: "English",
    lessons: [
      { id: `english-${grade}-1`, name: "Flamingo - Prose" },
      { id: `english-${grade}-2`, name: "Flamingo - Poetry" },
      { id: `english-${grade}-3`, name: "Vistas" },
      { id: `english-${grade}-4`, name: "Grammar" },
      { id: `english-${grade}-5`, name: "Writing" },
    ],
  },
  {
    id: `accountancy-${grade}`,
    name: "Accountancy",
    lessons: [
      { id: `accountancy-${grade}-1`, name: "Financial Accounting" },
      { id: `accountancy-${grade}-2`, name: "Partnership Accounts" },
      { id: `accountancy-${grade}-3`, name: "Company Accounts" },
      { id: `accountancy-${grade}-4`, name: "Analysis of Statements" },
      { id: `accountancy-${grade}-5`, name: "Computerised Accounting" },
    ],
  },
  {
    id: `commerce-${grade}`,
    name: "Commerce",
    lessons: [
      { id: `commerce-${grade}-1`, name: "Business Studies" },
      { id: `commerce-${grade}-2`, name: "Marketing" },
      { id: `commerce-${grade}-3`, name: "Finance" },
      { id: `commerce-${grade}-4`, name: "Entrepreneurship" },
      { id: `commerce-${grade}-5`, name: "Economics" },
    ],
  },
  {
    id: `economics-${grade}`,
    name: "Economics",
    lessons: [
      { id: `economics-${grade}-1`, name: "Microeconomics" },
      { id: `economics-${grade}-2`, name: "Macroeconomics" },
      { id: `economics-${grade}-3`, name: "Indian Economy" },
      { id: `economics-${grade}-4`, name: "Statistics" },
      { id: `economics-${grade}-5`, name: "Development" },
    ],
  },
];

function getSyllabusForGrade(grade: number): Subject[] {
  if (grade >= 1 && grade <= 5) return primarySubjects(grade);
  if (grade >= 6 && grade <= 10) return middleSubjects(grade);
  if (grade === 11) return hscScienceSubjects(11);
  if (grade === 12) return hscScienceSubjects(12);
  return primarySubjects(1);
}

export function getGradeSyllabus(grade: number): GradeSyllabus {
  return { grade, subjects: getSyllabusForGrade(grade) };
}

export function getLesson(grade: number, lessonId: string): { subject: Subject; lesson: Lesson } | null {
  const { subjects } = getGradeSyllabus(grade);
  for (const subject of subjects) {
    const lesson = subject.lessons.find((l) => l.id === lessonId);
    if (lesson) return { subject, lesson };
  }
  return null;
}

export const GRADES = Array.from({ length: 12 }, (_, i) => i + 1);
