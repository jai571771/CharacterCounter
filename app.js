const messageInput = document.getElementById('message');
const charCountSpan = document.getElementById('char-count');
const charRemainingSpan = document.getElementById('char-remaining');
const warningMessage = document.getElementById('warning-message');

const MAX_CHARACTERS = 200;

// Update counter and check limit when user types
messageInput.addEventListener('input', () => {
    const currentLength = messageInput.value.length;
    const remaining = MAX_CHARACTERS - currentLength;

    // Display how many characters have been typed and remaining
    charCountSpan.textContent = `${currentLength}/${MAX_CHARACTERS} characters`;
    charRemainingSpan.textContent = `${remaining} remaining`;

    // Display or hide the warning message
    if (currentLength >= MAX_CHARACTERS) {
        warningMessage.classList.remove('hidden');
    } else {
        warningMessage.classList.add('hidden');
    }
});

// Prevent typing further when the limit is reached
messageInput.addEventListener('keydown', (event) => {
    const currentLength = messageInput.value.length;
    
    // Always allow basic utility keys like backspace, delete, and arrow navigation
    const isControlKey = event.key === 'Backspace' || 
                         event.key === 'Delete' || 
                         event.key.startsWith('Arrow');
    
    // If limit is reached and key is not a utility key, prevent default typing action
    if (currentLength >= MAX_CHARACTERS && !isControlKey) {
        event.preventDefault();
    }
});