function calculateEntropy() {
    const passwordInput = document.getElementById('passwordInput');
    const entropyValue = document.getElementById('entropyValue');
    const strengthProgress = document.getElementById('strengthProgress');
    const securityStatus = document.getElementById('securityStatus');
    const poolSizeDisplay = document.getElementById('poolSizeDisplay');
    const crackTimeDisplay = document.getElementById('crackTimeDisplay');

    let password = passwordInput.value;
    let length = password.length;

    if (length === 0) {
        entropyValue.innerText = "0";
        strengthProgress.style.width = "0%";
        securityStatus.innerText = "NO PAYLOAD";
        securityStatus.style.color = "#c5c6c7";
        poolSizeDisplay.innerText = "0";
        crackTimeDisplay.innerText = "Instant";
        resetCriteria();
        return;
    }

    let hasUpper = /[A-Z]/.test(password);
    let hasLower = /[a-z]/.test(password);
    let hasNumber = /[0-9]/.test(password);
    let hasSpecial = /[^A-Za-z0-9]/.test(password);

    let poolSize = 0;
    if (hasLower) poolSize += 26;
    if (hasUpper) poolSize += 26;
    if (hasNumber) poolSize += 10;
    if (hasSpecial) poolSize += 32;

    poolSizeDisplay.innerText = poolSize;

    let entropy = Math.log2(poolSize) * length;
    entropy = Math.round(entropy * 100) / 100;
    entropyValue.innerText = Math.round(entropy);

    updateCriteria(password, length, hasUpper, hasLower, hasNumber, hasSpecial);

    let progressPercent = Math.min((entropy / 128) * 100, 100);
    strengthProgress.style.width = progressPercent + "%";

    if (entropy < 40) {
        securityStatus.innerText = "VERY WEAK";
        securityStatus.style.color = "#ff4d4d";
        strengthProgress.style.backgroundColor = "#ff4d4d";
    } else if (entropy >= 40 && entropy < 60) {
        securityStatus.innerText = "WEAK / VULNERABLE";
        securityStatus.style.color = "#ff9100";
        strengthProgress.style.backgroundColor = "#ff9100";
    } else if (entropy >= 60 && entropy < 80) {
        securityStatus.innerText = "REASONABLE STRENGTH";
        securityStatus.style.color = "#ffea00";
        strengthProgress.style.backgroundColor = "#ffea00";
    } else {
        securityStatus.innerText = "CRYPTOGRAPHICALLY SECURE";
        securityStatus.style.color = "#00e676";
        strengthProgress.style.backgroundColor = "#00e676";
    }

    calculateCrackTime(entropy);
}

function updateCriteria(password, length, hasUpper, hasLower, hasNumber, hasSpecial) {
    toggleCriterion('critLength', length >= 8);
    toggleCriterion('critUpper', hasUpper);
    toggleCriterion('critLower', hasLower);
    toggleCriterion('critNumber', hasNumber);
    toggleCriterion('critSpecial', hasSpecial);
}

function toggleCriterion(id, isValid) {
    const element = document.getElementById(id);
    if (isValid) {
        element.classList.add('valid');
    } else {
        element.classList.remove('valid');
    }
}

function resetCriteria() {
    const ids = ['critLength', 'critUpper', 'critLower', 'critNumber', 'critSpecial'];
    ids.forEach(id => document.getElementById(id).classList.remove('valid'));
}

function calculateCrackTime(entropy) {
    const crackTimeDisplay = document.getElementById('crackTimeDisplay');
    let guessesPerSecond = 1e10; 
    let totalGuesses = Math.pow(2, entropy);
    let secondsToCrack = (totalGuesses / 2) / guessesPerSecond;

    if (secondsToCrack < 1) {
        crackTimeDisplay.innerText = "Instant";
        return;
    }

    let minutes = secondsToCrack / 60;
    let hours = minutes / 60;
    let days = hours / 24;
    let years = days / 365;

    if (years > 1e6) {
        crackTimeDisplay.innerText = (years / 1e6).toFixed(1) + " Million Years";
    } else if (years >= 1) {
        crackTimeDisplay.innerText = Math.round(years) + " Years";
    } else if (days >= 1) {
        crackTimeDisplay.innerText = Math.round(days) + " Days";
    } else if (hours >= 1) {
        crackTimeDisplay.innerText = Math.round(hours) + " Hours";
    } else {
        crackTimeDisplay.innerText = Math.round(minutes) + " Minutes";
    }
}

function generatePassword() {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let password = "";
    for (let i = 0; i < 16; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById('passwordInput').value = password;
    calculateEntropy();
}

document.getElementById('passwordInput').addEventListener('input', calculateEntropy);
document.getElementById('generateBtn').addEventListener('click', generatePassword);

