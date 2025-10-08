/**
 * Random Word List Generator
 * A vanilla JavaScript web app that generates random words from a predefined corpus
 * Features: customizable word count, separators, unique word options, clipboard copy
 */

// Import the word corpus from the external file
import wordsStr from "./orchard-street-long.js";

// Initialize variables for the word list and its size
let words = [];
let corpusSize = 0;

// Load and process the word list with error handling
try {
  // Split the imported string by "|" to get individual words
  words = wordsStr.split("|");

  // Store the total number of words in the corpus
  corpusSize = words.length;
} catch (error) {
  // Log any errors that occur during word list loading
  console.error("Failed to load word list:", error);
  corpusSize = 0;
}

// Wait for the DOM to be fully loaded before initializing the app
document.addEventListener("DOMContentLoaded", () => {
  // Get references to all DOM elements we'll need to interact with
  const numWordsInput = document.getElementById("num-words");
  const separatorInput = document.getElementById("separator");
  const uniqueCheckbox = document.getElementById("unique");
  const generateBtn = document.getElementById("generate");
  const outputTextarea = document.getElementById("output");
  const copyBtn = document.getElementById("copy");
  const clearBtn = document.getElementById("clear");

  // Create a toast notification element for user feedback
  // This prevents layout shifts by using fixed positioning
  const toast = document.createElement("div");
  toast.id = "toast";

  // Position the toast at the bottom center of the screen
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.left = "50%";
  toast.style.transform = "translateX(-50%) translateY(20px)";

  // Style the toast appearance
  toast.style.backgroundColor = "#333";
  toast.style.color = "white";
  toast.style.padding = "12px 20px";
  toast.style.borderRadius = "4px";
  toast.style.fontSize = "14px";
  toast.style.zIndex = "1000";
  toast.style.opacity = "0";
  toast.style.transition = "opacity 0.3s ease, transform 0.3s ease";
  toast.style.pointerEvents = "none";
  toast.style.maxWidth = "80%";
  toast.style.textAlign = "center";
  toast.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.2)";
  toast.style.wordWrap = "break-word";

  // Add the toast to the document body
  document.body.appendChild(toast);

  /**
   * Display a toast notification to provide user feedback
   * @param {string} message - The message to display
   * @param {boolean} isError - Whether this is an error message (affects styling)
   */
  const showToast = (message, isError = false) => {
    // Set the message text
    toast.textContent = message;

    // Change background color based on message type
    toast.style.backgroundColor = isError ? "#f44336" : "#4caf50";

    // Make the toast visible and animate it into position
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
    toast.style.pointerEvents = "auto";

    // Auto-hide the toast after 3 seconds
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(-50%) translateY(20px)";

      // Disable pointer events after animation completes
      setTimeout(() => {
        toast.style.pointerEvents = "none";
      }, 300);
    }, 3000);
  };

  // Input validation
  numWordsInput.addEventListener("input", () => {
    const num = parseInt(numWordsInput.value);

    // Check if input is invalid (not a number, too small, or too large)
    if (numWordsInput.value && (isNaN(num) || num < 1 || num > 1000)) {
      // Highlight the input field with red border for invalid input
      numWordsInput.style.borderColor = "red";
    } else {
      // Reset to default border color for valid input
      numWordsInput.style.borderColor = "#ccc";
    }
  });

  // Handle empty separator
  if (!separatorInput.value) {
    separatorInput.value = " ";
  }

  // Retrieve stored values from localStorage on page load
  const storedNumWords = localStorage.getItem("numWords");
  const storedSeparator = localStorage.getItem("separator");

  // Set the input fields with stored values if they exist
  if (storedNumWords && !isNaN(parseInt(storedNumWords))) {
    numWordsInput.value = storedNumWords;
  }
  if (storedSeparator) {
    separatorInput.value = storedSeparator;
  }

  /**
   * Generate a cryptographically secure random integer
   * Falls back to Math.random() if crypto API is not available
   * @param {number} max - The maximum value (exclusive)
   * @returns {number} A random integer between 0 and max-1
   */
  const getRandomInt = (max) => {
    // Use cryptographically secure random number generation if available
    if (window.crypto && window.crypto.getRandomValues) {
      const array = new Uint32Array(1);
      window.crypto.getRandomValues(array);
      return array[0] % max;
    } else {
      // Fallback to standard Math.random()
      return Math.floor(Math.random() * max);
    }
  };

  // Event handler for the generate button - main functionality
  generateBtn.addEventListener("click", () => {
    // Check if word list was loaded successfully
    if (corpusSize === 0) {
      showToast("Word list not loaded. Please check the file.", true);
      return;
    }

    // Parse and validate the number of words input
    const num = parseInt(numWordsInput.value);
    if (isNaN(num) || num < 1 || num > 1000) {
      showToast("Please enter a valid number between 1 and 1000.", true);

      // Focus the input field to help the user correct the error
      numWordsInput.focus();
      return;
    }

    // Process the separator input, converting \n to actual newlines
    let sep = separatorInput.value.replace(/\\n/g, "\n");

    // Check if unique words option is selected
    const unique = uniqueCheckbox.checked;

    let selected = [];

    if (unique) {
      // Validate that we can generate the requested number of unique words
      if (num > corpusSize) {
        showToast(
          `Cannot generate more unique words than the corpus size (${corpusSize}).`,
          true
        );
        return;
      }

      // Create a shuffled copy of the word array and take the first 'num' words
      const shuffled = [...words].sort(() => Math.random() - 0.5);
      selected = shuffled.slice(0, num);
    } else {
      // Generate words with possible duplicates
      for (let i = 0; i < num; i++) {
        // Select a random word from the corpus
        selected.push(words[getRandomInt(corpusSize)]);
      }
    }

    // Join the selected words with the chosen separator and display in textarea
    outputTextarea.value = selected.join(sep);

    // Store the current values in localStorage
    localStorage.setItem("numWords", numWordsInput.value);
    localStorage.setItem("separator", separatorInput.value);

    // Show success message with word count
    showToast(`Generated ${num} word${num > 1 ? "s" : ""} successfully!`);
  });

  // Event handler for the clear button
  clearBtn.addEventListener("click", () => {
    // Clear the output textarea
    outputTextarea.value = "";

    // Show confirmation message
    showToast("Output cleared.");
  });

  // Event handler for the copy to clipboard button
  copyBtn.addEventListener("click", () => {
    // Check if there's content to copy
    if (!outputTextarea.value) {
      showToast("Nothing to copy.", true);
      return;
    }

    // Check if the Clipboard API is supported
    if (!navigator.clipboard) {
      showToast("Clipboard API not supported in this browser.", true);
      return;
    }

    // Attempt to copy the text to clipboard
    navigator.clipboard
      .writeText(outputTextarea.value)
      .then(() => {
        // Success - show confirmation
        showToast("Copied to clipboard!");
      })
      .catch((err) => {
        // Error - show failure message with error details
        showToast("Failed to copy: " + err.message, true);
      });
  });

  // Global keyboard event listener for shortcuts
  document.addEventListener("keydown", (e) => {
    // Allow pressing Enter to generate words (except when focused on textarea)
    if (e.key === "Enter" && e.target !== outputTextarea) {
      e.preventDefault(); // Prevent default form submission
      generateBtn.click(); // Trigger the generate button
    }

    // Allow default Ctrl+C behavior when textarea is focused
    if (e.ctrlKey && e.key === "c" && e.target === outputTextarea) {
      // Allow default copy behavior - don't prevent it
    }
  });
});
