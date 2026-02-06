const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const proposalCard = document.getElementById('proposal-card');
const successCard = document.getElementById('success-card');
const nameDisplay = document.getElementById('name-display');

// Extract name from URL hash
function getValentineName() {
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
        // Remove the # and decode the name
        return decodeURIComponent(hash.substring(1));
    }
    return null;
}

// Personalize the message
function personalizePage() {
    const name = getValentineName();

    if (name) {
        // Add personalized name to the heading
        nameDisplay.textContent = `, ${name}`;
    } else {
        // If no name in URL, redirect to create page
        if (!window.location.pathname.includes('index.html') && window.location.pathname !== '/') {
            window.location.href = 'index.html';
        }
    }
}

// Initialize personalization on page load
personalizePage();


// Logic for the 'No' button moving away
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// Logic for clicking 'Yes'
yesBtn.addEventListener('click', () => {
    proposalCard.classList.add('hidden');
    successCard.classList.remove('hidden');
});