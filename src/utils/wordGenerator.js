import { generate } from "random-words";

// Generate a paragraph for the assessment test
export const generateParagraph = (count = 100) => {
  return generate({
    exactly: count,
    minLength: 2,
    maxLength: 9,
  })
    .map((word) => word.toLowerCase())
    .filter((word) => /^[a-z]+$/.test(word))
    .join(" ");
};

// Generate words containing any selected letter
export const generateWordsForLetters = (
  letters = [],
  count = 20
) => {
  const selectedLetters = letters.map((letter) =>
    letter.toLowerCase()
  );

  if (!selectedLetters.length) return [];

  const generated = generate({
    exactly: 1200,
    minLength: 3,
    maxLength: 9,
  });

  const matchingWords = generated
    .map((word) => word.toLowerCase())
    .filter((word) => /^[a-z]+$/.test(word))
    .filter((word) =>
      selectedLetters.some((letter) => word.includes(letter))
    );

  return [...new Set(matchingWords)].slice(0, count);
};

// Generate a complete A-Z alphabet
export const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");
