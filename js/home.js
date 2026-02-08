/* =========================================
   TYPING TEXT EFFECT (Home Page Only)
   ========================================= */

const textElement = document.querySelector(".type-text");
// Yahan aap jo chahe wo words likh sakte hain
const words = ["Web Developer", "Video Editor", "Travel Agent"]; 

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        // Delete letters
        textElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50; // Faster deleting
    } else {
        // Add letters
        textElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100; // Normal typing
    }

    // Word complete hone par
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at end of word
    } 
    // Word delete hone par
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length; // Next word
        typeSpeed = 500; // Pause before new word
    }

    setTimeout(typeEffect, typeSpeed);
}

// Start animation only if element exists
if (textElement) {
    typeEffect();
}