const nameInput = document.getElementById('valentine-name');
const generateBtn = document.getElementById('generate-btn');
const resultSection = document.getElementById('result-section');
const generatedLinkInput = document.getElementById('generated-link');
const copyBtn = document.getElementById('copy-btn');
const copyText = document.getElementById('copy-text');
const copiedText = document.getElementById('copied-text');
const previewBtn = document.getElementById('preview-btn');

// Enable/disable generate button based on input
nameInput.addEventListener('input', () => {
    const name = nameInput.value.trim();
    generateBtn.disabled = name.length === 0;
});

// Generate link
generateBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();

    if (name.length === 0) {
        return;
    }

    // Encode the name for URL
    const encodedName = encodeURIComponent(name);

    // Generate the full URL with hash
    let baseUrl = window.location.origin + window.location.pathname;
    if (baseUrl.endsWith('/')) {
        baseUrl += 'proposal.html';
    } else {
        baseUrl = baseUrl.replace('index.html', 'proposal.html');
    }
    const fullUrl = `${baseUrl}#${encodedName}`;

    // Display the link
    generatedLinkInput.value = fullUrl;
    resultSection.classList.remove('hidden');

    // Reset copy button text
    copyText.classList.remove('hidden');
    copiedText.classList.add('hidden');
});

// Copy to clipboard
copyBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(generatedLinkInput.value);

        // Show "Copied!" feedback
        copyText.classList.add('hidden');
        copiedText.classList.remove('hidden');

        // Reset after 2 seconds
        setTimeout(() => {
            copyText.classList.remove('hidden');
            copiedText.classList.add('hidden');
        }, 2000);
    } catch (err) {
        // Fallback for older browsers
        generatedLinkInput.select();
        document.execCommand('copy');

        copyText.classList.add('hidden');
        copiedText.classList.remove('hidden');

        setTimeout(() => {
            copyText.classList.remove('hidden');
            copiedText.classList.add('hidden');
        }, 2000);
    }
});

// Preview the message
previewBtn.addEventListener('click', () => {
    window.open(generatedLinkInput.value, '_blank');
});

// Allow Enter key to generate
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !generateBtn.disabled) {
        generateBtn.click();
    }
});

// Initial state
generateBtn.disabled = true;
