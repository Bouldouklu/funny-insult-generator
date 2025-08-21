/**
 * Funny Insult Generator - JavaScript Logic
 * This file contains all the functionality for generating random insults
 * using vegetables, fruits, and absurd combinations
 */

// Arrays containing different parts of our insults
// These are the building blocks we'll combine randomly

// Adjectives - describing words that make the insults funnier
const adjectives = [
    'soggy', 'moldy', 'rotten', 'wilted', 'squishy', 'stale', 'mushy', 'limp',
    'crusty', 'wrinkled', 'bitter', 'sour', 'overripe', 'undercooked', 'frozen',
    'pickled', 'fermented', 'expired', 'bruised', 'spotted', 'withered', 'dried-up'
];

// Vegetables for our insults
const vegetables = [
    'broccoli', 'cabbage', 'turnip', 'radish', 'beet', 'parsnip', 'leek',
    'celery', 'spinach', 'lettuce', 'kale', 'brussels sprout', 'cauliflower',
    'artichoke', 'asparagus', 'carrot', 'potato', 'onion', 'garlic', 'cucumber'
];

// Fruits for our insults
const fruits = [
    'banana', 'grape', 'apple', 'orange', 'lemon', 'lime', 'grapefruit',
    'coconut', 'pineapple', 'watermelon', 'cantaloupe', 'papaya', 'mango',
    'peach', 'pear', 'plum', 'cherry', 'berry', 'kiwi', 'fig'
];

// Absurd/silly names to make insults more ridiculous
const absurdNames = [
    'McSquishface', 'Wobblybottom', 'Noodlebrain', 'Jellylegs', 'Goofynose',
    'Sillypants', 'Wiggletoes', 'Bumblebee', 'Snickerdoodle', 'Fluffernutter',
    'Gigglesnort', 'Doodlebug', 'Whippoorwill', 'Nincompoop', 'Lollygagger',
    'Shenanigan', 'Hullabaloo', 'Kerfuffle', 'Balderdash', 'Poppycock'
];

// Insult templates - different sentence structures to make variety
const insultTemplates = [
    "You absolute {adjective} {item}!",
    "What a {adjective} {item} you are!",
    "You're nothing but a {adjective} {item}!",
    "Look here, you {adjective} {item}!",
    "Listen up, {adjective} {item}!",
    "You're such a {adjective} {item}, it's not even funny!",
    "Of all the {adjective} {item}s I've met, you're the worst!",
    "You {adjective} {item}, how dare you!",
    "What kind of {adjective} {item} are you?!",
    "You're acting like a complete {adjective} {item}!"
];

// Variable to store the current insult so we can copy it later
let currentInsult = '';

/**
 * Function to get a random element from any array
 * This is a helper function we'll use multiple times
 * @param {Array} array - The array to pick a random element from
 * @returns {string} - A random element from the array
 */
function getRandomElement(array) {
    // Math.random() gives us a number between 0 and 1
    // We multiply by array length and use Math.floor to get a whole number
    const randomIndex = Math.floor(Math.random() * array.length);
    return array[randomIndex];
}

/**
 * Function to get a random item (vegetable, fruit, or absurd name)
 * We'll randomly choose which category to pick from
 * @returns {string} - A random item from vegetables, fruits, or absurd names
 */
function getRandomItem() {
    // Create an array of all our item categories
    const allItems = [...vegetables, ...fruits, ...absurdNames];
    
    // Alternative approach: randomly choose a category first, then an item from that category
    // const categories = [vegetables, fruits, absurdNames];
    // const randomCategory = getRandomElement(categories);
    // return getRandomElement(randomCategory);
    
    return getRandomElement(allItems);
}

/**
 * Main function to generate a complete insult
 * This combines all our random elements into a funny insult
 * @returns {string} - A complete, randomly generated insult
 */
function generateRandomInsult() {
    // Get random components for our insult
    const randomAdjective = getRandomElement(adjectives);
    const randomItem = getRandomItem();
    const randomTemplate = getRandomElement(insultTemplates);
    
    // Replace the placeholders in our template with actual words
    // We use replace() to substitute {adjective} and {item} with our random picks
    let insult = randomTemplate
        .replace('{adjective}', randomAdjective)
        .replace('{item}', randomItem);
    
    return insult;
}

/**
 * Function called when the "Generate Insult" button is clicked
 * This updates the display and shows the new insult to the user
 */
function generateInsult() {
    // Generate a new random insult
    currentInsult = generateRandomInsult();
    
    // Get the HTML element where we display the insult
    const insultDisplay = document.getElementById('insultDisplay');
    const copyBtn = document.getElementById('copyBtn');
    const copyMessage = document.getElementById('copyMessage');
    
    // Update the display with our new insult
    insultDisplay.innerHTML = `<p>${currentInsult}</p>`;
    
    // Add animation class for a nice effect
    insultDisplay.classList.add('new-insult');
    
    // Remove the animation class after animation completes
    setTimeout(() => {
        insultDisplay.classList.remove('new-insult');
    }, 600);
    
    // Show the copy button now that we have an insult
    copyBtn.style.display = 'inline-block';
    
    // Hide any previous copy message
    copyMessage.classList.remove('show');
    copyMessage.textContent = '';
    
    // Log the insult to browser console for debugging (optional)
    console.log('Generated insult:', currentInsult);
}

/**
 * Function to copy the current insult to the clipboard
 * This uses the modern Clipboard API for copying text
 */
function copyInsult() {
    // Check if we have an insult to copy
    if (!currentInsult) {
        alert('Please generate an insult first!');
        return;
    }
    
    // Get the copy message element
    const copyMessage = document.getElementById('copyMessage');
    
    // Use the Clipboard API to copy text
    // This is the modern way to copy to clipboard
    if (navigator.clipboard && window.isSecureContext) {
        // Modern approach - works in secure contexts (HTTPS)
        navigator.clipboard.writeText(currentInsult)
            .then(() => {
                // Success - show confirmation message
                showCopyMessage('Insult copied to clipboard! 📋');
            })
            .catch(err => {
                // Error - show error message
                console.error('Failed to copy text: ', err);
                showCopyMessage('Failed to copy. Try selecting and copying manually.');
            });
    } else {
        // Fallback approach for older browsers or non-secure contexts
        // This creates a temporary input element, selects the text, and copies it
        const textArea = document.createElement('textarea');
        textArea.value = currentInsult;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            // Use the older execCommand method
            const successful = document.execCommand('copy');
            if (successful) {
                showCopyMessage('Insult copied to clipboard! 📋');
            } else {
                showCopyMessage('Failed to copy. Try selecting and copying manually.');
            }
        } catch (err) {
            console.error('Fallback copy failed: ', err);
            showCopyMessage('Failed to copy. Try selecting and copying manually.');
        }
        
        // Clean up - remove the temporary text area
        document.body.removeChild(textArea);
    }
}

/**
 * Helper function to show copy confirmation message
 * @param {string} message - The message to display
 */
function showCopyMessage(message) {
    const copyMessage = document.getElementById('copyMessage');
    copyMessage.textContent = message;
    copyMessage.classList.add('show');
    
    // Hide the message after 3 seconds
    setTimeout(() => {
        copyMessage.classList.remove('show');
    }, 3000);
}

/**
 * Function that runs when the page loads
 * This sets up any initial state or event listeners
 */
function initializeApp() {
    // Log that the app is ready
    console.log('Funny Insult Generator loaded and ready!');
    
    // Generate an initial insult automatically when the page loads
    generateInsult();
    
    // Add keyboard shortcuts for better user experience
    document.addEventListener('keydown', function(event) {
        // Press Enter or Space to generate new insult
        if (event.key === 'Enter' || event.key === ' ') {
            // Prevent default behavior (like scrolling for space)
            event.preventDefault();
            generateInsult();
        }
        // Press 'C' to copy current insult
        else if (event.key.toLowerCase() === 'c' && currentInsult) {
            copyInsult();
        }
    });
}

// Run initialization when the page loads
// This ensures all HTML elements are loaded before we try to use them
document.addEventListener('DOMContentLoaded', initializeApp);

// Optional: Add some fun console messages for developers who open dev tools
console.log('🥕 Welcome to the Funny Insult Generator! 🍌');
console.log('Press Enter or Space to generate insults!');
console.log('Press C to copy the current insult!');