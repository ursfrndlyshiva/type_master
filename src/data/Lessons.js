/* ==========================================
   TYPING CURRICULUM
   Beginner to Expert
========================================== */

// Lesson filter categories
export const categories = [
  "All Lessons",
  "Home Row",
  "Top Row",
  "Bottom Row",
  "Words",
  "Sentences",
  "Punctuation",
  "Numbers",
  "Coding",
  "Professional",
];

// ==========================================
// DIFFICULTY SETTINGS
// ==========================================

export const difficultySettings = {
  Beginner: {
    duration: 60,
    minAccuracy: 90,
    xp: 40,
  },

  Elementary: {
    duration: 60,
    minAccuracy: 93,
    xp: 60,
  },

  Intermediate: {
    duration: 180,
    minAccuracy: 95,
    xp: 80,
  },

  Advanced: {
    duration: 180,
    minAccuracy: 96,
    xp: 100,
  },

  Expert: {
    duration: 300,
    minAccuracy: 98,
    xp: 150,
  },
};

// ==========================================
// LESSON DEFINITIONS
// ==========================================

const lessonDefinitions = [
  // ----------------------------------------
  // BEGINNER - LEVELS 1 TO 5
  // ----------------------------------------

  {
    category: "Beginner",
    lessons: [
      {
        id: 1,
        title: "Home Row Foundation",
        description: "Learn the F, J, D and K keys.",
        type: "Home Row",
        targetWpm: 5,
        text: "asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf ",
      },
      {
        id: 2,
        title: "Home Row Words",
        description: "Practice simple home row words.",
        type: "Words",
        targetWpm: 10,
        text: "ask dad fall glad flask salad lads hall shall dash flash",
      },
      {
        id: 3,
        title: "Top Row Introduction",
        description: "Practice reaching the top row.",
        type: "Top Row",
        targetWpm: 15,
        text: "we write tree quiet type power water your wire tower",
      },
      {
        id: 4,
        title: "Bottom Row Introduction",
        description: "Learn the bottom row keys.",
        type: "Bottom Row",
        targetWpm: 20,
        text: "zoo box mix van cab can man ban zero move zone",
      },
      {
        id: 5,
        title: "Basic Word Challenge",
        description: "Combine all three keyboard rows.",
        type: "Words",
        targetWpm: 25,
        text: "the quick brown fox jumps over the lazy dog and runs away",
      },
    ],
  },

  // ----------------------------------------
  // ELEMENTARY - LEVELS 6 TO 10
  // ----------------------------------------

  {
    category: "Elementary",
    lessons: [
      {
        id: 6,
        title: "Common Words",
        description: "Improve speed with frequently used words.",
        type: "Words",
        targetWpm: 25,
        text: "people work every day to learn new things and improve their skills",
      },
      {
        id: 7,
        title: "Short Sentences",
        description: "Build rhythm while typing complete sentences.",
        type: "Sentences",
        targetWpm: 27,
        text: "Practice every day to become a better typist. Accuracy is more important than speed.",
      },
      {
        id: 8,
        title: "Capital Letters",
        description: "Practice capitalization and shift key usage.",
        type: "Sentences",
        targetWpm: 28,
        text: "My name is John. I live in India. Today is a beautiful day.",
      },
      {
        id: 9,
        title: "Punctuation Practice",
        description: "Type commas, periods, and question marks.",
        type: "Punctuation",
        targetWpm: 30,
        text: "Hello, how are you? I am doing well. Thank you for asking!",
      },
      {
        id: 10,
        title: "Elementary Speed Test",
        description: "Combine words and sentences in a timed challenge.",
        type: "Sentences",
        targetWpm: 30,
        text: "Typing is a useful skill. Practice regularly, maintain accuracy, and gradually improve your speed.",
      },
    ],
  },

  // ----------------------------------------
  // INTERMEDIATE - LEVELS 11 TO 15
  // ----------------------------------------

  {
    category: "Intermediate",
    lessons: [
      {
        id: 11,
        title: "Long Sentences",
        description: "Type longer sentences with consistent rhythm.",
        type: "Sentences",
        targetWpm: 35,
        text: "Consistent practice helps you improve your typing speed and accuracy while reducing unnecessary mistakes.",
      },
      {
        id: 12,
        title: "Numbers and Dates",
        description: "Practice numbers, dates, and common formats.",
        type: "Numbers",
        targetWpm: 35,
        text: "The meeting is scheduled for 10:30 AM on 15 December 2026.",
      },
      {
        id: 13,
        title: "Symbols and Punctuation",
        description: "Practice common symbols and punctuation.",
        type: "Punctuation",
        targetWpm: 37,
        text: "Price: $25.50, discount: 10%, total: $22.95. Is this correct?",
      },
      {
        id: 14,
        title: "Paragraph Practice",
        description: "Build endurance with complete paragraphs.",
        type: "Sentences",
        targetWpm: 38,
        text: "Typing is an essential computer skill. It allows people to communicate faster, complete their work efficiently, and focus more on the ideas they want to express.",
      },
      {
        id: 15,
        title: "Intermediate Speed Test",
        description: "Test your speed and accuracy over three minutes.",
        type: "Sentences",
        targetWpm: 40,
        text: "Developing strong typing skills requires patience and regular practice. Focus on correct finger placement, maintain a comfortable posture, and avoid looking at the keyboard. As your accuracy improves, your typing speed will gradually increase.",
      },
    ],
  },

  // ----------------------------------------
  // ADVANCED - LEVELS 16 TO 20
  // ----------------------------------------

  {
    category: "Advanced",
    lessons: [
      {
        id: 16,
        title: "Advanced Vocabulary",
        description: "Practice longer and more complex words.",
        type: "Professional",
        targetWpm: 45,
        text: "Communication, responsibility, productivity, concentration, consistency, development, and professional achievement require dedication.",
      },
      {
        id: 17,
        title: "Technical Writing",
        description: "Type technical and computer-related content.",
        type: "Professional",
        targetWpm: 48,
        text: "Modern applications use databases, programming languages, APIs, and cloud infrastructure to deliver reliable services.",
      },
      {
        id: 18,
        title: "Numbers and Data",
        description: "Practice data, percentages, and calculations.",
        type: "Numbers",
        targetWpm: 50,
        text: "Revenue increased by 12.5%, from $40,000 to $45,000, during the first quarter of 2026.",
      },
      {
        id: 19,
        title: "Coding Fundamentals",
        description: "Practice typing JavaScript code snippets.",
        type: "Coding",
        targetWpm: 52,
        text: "const users = []; function addUser(name) { users.push(name); return users.length; }",
      },
      {
        id: 20,
        title: "Advanced Speed Test",
        description: "Complete a challenging three-minute assessment.",
        type: "Professional",
        targetWpm: 55,
        text: "Technology continues to transform the way people communicate, collaborate, and solve complex problems. Software developers create applications that help businesses automate processes, analyze information, and provide better services to their customers.",
      },
    ],
  },

  // ----------------------------------------
  // EXPERT - LEVELS 21 TO 25
  // ----------------------------------------

  {
    category: "Expert",
    lessons: [
      {
        id: 21,
        title: "Professional Communication",
        description: "Practice formal business communication.",
        type: "Professional",
        targetWpm: 60,
        text: "Dear team, please review the attached report and provide your feedback before the scheduled meeting. Your suggestions will help us finalize the project requirements.",
      },
      {
        id: 22,
        title: "Advanced Programming",
        description: "Practice complex programming syntax.",
        type: "Coding",
        targetWpm: 65,
        text: "const fetchUsers = async () => { try { const response = await fetch('/api/users'); return await response.json(); } catch (error) { console.error(error); } };",
      },
      {
        id: 23,
        title: "Technical Documentation",
        description: "Practice professional technical paragraphs.",
        type: "Professional",
        targetWpm: 70,
        text: "A scalable software architecture separates application responsibilities into reusable components. Proper error handling, validation, testing, and documentation help maintain reliability as the application grows.",
      },
      {
        id: 24,
        title: "Coding and Symbols",
        description: "Type challenging code with punctuation and symbols.",
        type: "Coding",
        targetWpm: 75,
        text: "const calculateTotal = (items) => items.reduce((sum, item) => sum + item.price * item.quantity, 0);",
      },
      {
        id: 25,
        title: "Expert Typing Championship",
        description: "Complete the final five-minute professional typing test.",
        type: "Professional",
        targetWpm: 80,
        text: "Professional typing requires a balance of speed, accuracy, consistency, and endurance. Skilled typists maintain proper finger placement while working with complex sentences, technical terminology, numbers, and punctuation. Regular practice improves muscle memory and reduces unnecessary movement. The ultimate goal is to communicate ideas efficiently without sacrificing accuracy or readability.",
      },
    ],
  },
];

// ==========================================
// GENERATE FINAL LESSON SECTIONS
// ==========================================

export const lessonSections = lessonDefinitions.map((section) => {
  const settings = difficultySettings[section.category];

  return {
    category: section.category,

    lessons: section.lessons.map((lesson) => ({
      ...lesson,
      duration: settings.duration,
      minAccuracy: settings.minAccuracy,
      targetWpm: lesson.targetWpm,
      maxErrors: null,
      xp: settings.xp,
      practices: 1,
      testType: "timed",
    })),
  };
});

// ==========================================
// GENERATE PRACTICE TEXT DATA
// Compatible with existing Practice.jsx
// ==========================================

export const practiceTexts = lessonDefinitions.flatMap((section) =>
  section.lessons.map((lesson) => ({
    lessonId: lesson.id,
    exercises: [lesson.text],
  }))
);

// ==========================================
// HELPER: GET ALL LESSONS
// ==========================================

export const allLessons = lessonSections.flatMap(
  (section) => section.lessons
);

// ==========================================
// HELPER: GET LESSON BY ID
// ==========================================

export const getLessonById = (id) =>
  allLessons.find((lesson) => lesson.id === Number(id));

// ==========================================
// HELPER: GET PRACTICE TEXT
// ==========================================

export const getPracticeText = (lessonId) =>
  practiceTexts.find(
    (item) => item.lessonId === Number(lessonId)
  )?.exercises || [];
