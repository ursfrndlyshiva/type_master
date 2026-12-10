export const testCategories = [
  {
    id: "beginner",
    name: "Beginner",
    description: "Simple words and short sentences",
    targetWpm: 15,
    minAccuracy: 85,
    passages: [
      "the cat is on the mat. the dog is in the garden. i like to play with my friends.",
      "my name is sam. i have a red bag. the bag is big and i take it to school.",
      "the sun is bright today. birds fly in the sky. trees give us fresh air.",
      "i like to read books. books help us learn new things. reading is a good habit.",
      "the boy has a blue ball. he plays with his friends in the park every day."
    ]
  },
  {
    id: "intermediate",
    name: "Intermediate",
    description: "Longer sentences and punctuation",
    targetWpm: 25,
    minAccuracy: 90,
    passages: [
      "Learning a new skill takes time and patience. Practice every day, stay focused, and celebrate your progress.",
      "Technology has changed the way we communicate, work, and learn. It helps people share information quickly.",
      "A healthy lifestyle includes regular exercise, balanced meals, enough sleep, and positive daily habits.",
      "Reading improves vocabulary, develops imagination, and helps us understand different ideas and perspectives.",
      "Successful people build good habits. They set clear goals, manage their time, and keep moving forward."
    ]
  },
  {
    id: "advanced",
    name: "Advanced",
    description: "Complex sentences and challenging vocabulary",
    targetWpm: 40,
    minAccuracy: 95,
    passages: [
      "Programming requires logical thinking, creativity, and problem-solving skills. Developers continuously improve their knowledge through practice.",
      "Artificial intelligence is transforming industries by automating repetitive tasks and helping people make informed decisions.",
      "Consistency is more valuable than occasional perfection. Small improvements, repeated over time, can produce remarkable results.",
      "Effective communication involves listening carefully, expressing ideas clearly, and understanding different points of view.",
      "Modern applications combine performance, accessibility, security, and reliability to create meaningful user experiences."
    ]
  },
  {
    id: "expert",
    name: "Expert",
    description: "Technical text, numbers, and symbols",
    targetWpm: 50,
    minAccuracy: 97,
    passages: [
      "const calculateTotal = (price, quantity) => price * quantity; Always validate inputs before processing user data.",
      "In JavaScript, use const for fixed references and let for variables that need reassignment. Avoid unnecessary global variables.",
      "A reliable application should handle errors gracefully, validate user input, and provide meaningful feedback.",
      "The equation 25 * 4 = 100 demonstrates multiplication. Accuracy matters when working with numbers and formulas.",
      "Web development involves HTML, CSS, JavaScript, APIs, responsive layouts, and efficient state management."
    ]
  }
];

export const testDurations = [1, 3, 5];

export const getRandomTest = (difficulty = "beginner", duration = 1) => {
  const category = testCategories.find(
    (item) => item.id === difficulty
  );

  if (!category) return null;

  const randomIndex = Math.floor(
    Math.random() * category.passages.length
  );

  return {
    id: `${category.id}-${Date.now()}`,
    title: `${category.name} ${duration}-Minute Test`,
    difficulty: category.id,
    duration,
    targetWpm: category.targetWpm,
    minAccuracy: category.minAccuracy,
    text: category.passages[randomIndex]
  };
};

export const getRandomTests = (count = 5) => {
  const tests = [];

  for (let i = 0; i < count; i++) {
    const category =
      testCategories[
        Math.floor(Math.random() * testCategories.length)
      ];

    const passage =
      category.passages[
        Math.floor(Math.random() * category.passages.length)
      ];

    const duration =
      testDurations[
        Math.floor(Math.random() * testDurations.length)
      ];

    tests.push({
      id: `${category.id}-${i}-${Date.now()}`,
      title: `${category.name} Test ${i + 1}`,
      difficulty: category.id,
      duration,
      targetWpm: category.targetWpm,
      minAccuracy: category.minAccuracy,
      text: passage
    });
  }

  return tests;
};
