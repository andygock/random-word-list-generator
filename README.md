# Random Word List Generator

A robust vanilla JavaScript web app that generates random words from a predefined corpus.

## Features

- Generate a list of random words from the corpus in `orchard-street-long.js` (from [Orchard Street Wordlists project](https://github.com/sts10/orchard-street-wordlists)).
- Customize the number of words (1-1000) with real-time validation.
- Choose a custom separator (e.g., comma, space, newline using `\n`).
- Option to force unique words with duplicate prevention.
- Copy the generated list to the clipboard with fallback support.
- Clear output functionality.
- Keyboard shortcuts (Enter to generate).
- Responsive design for mobile devices.
- Accessibility features with ARIA labels.
- Status messages for user feedback.
- Cryptographically secure random number generation.

## Usage

1. Open `index.html` in a modern web browser.
2. Enter the desired number of words (1-1000).
3. Specify the separator (default is ", "; use `\n` for newlines).
4. Check "Force unique words" if you want no duplicates.
5. Click "Generate Words" or press Enter to create the list.
6. Use "Copy to Clipboard" to copy the output.
7. Use "Clear" to reset the output.

## Keyboard Shortcuts

- **Enter**: Generate words (when not focused on textarea)

## Requirements

- A modern web browser that supports ES6 modules and the Clipboard API.
- The `orchard-street-long.js` file must be present in the same directory.

## Notes

- The word corpus contains 17,576 carefully selected words; the app efficiently handles it without loading the entire file into memory unnecessarily.
- For unique words, the number requested cannot exceed the corpus size.
- The app uses cryptographically secure random numbers when available for better randomness.
- Fallback to standard Math.random() if crypto API is not available.
- Responsive design adapts to mobile screens.
- Accessibility features include ARIA labels and screen reader support.

## Files

- `index.html`: The main HTML file with the user interface.
- `script.js`: JavaScript logic for generating words and handling interactions (fully commented).
- `style.css`: CSS styles for a clean and user-friendly interface.
- `orchard-street-long.js`: The word corpus file (not to be edited).
