// DOM Elements
const plaintextArea = document.getElementById('plaintext');
const ciphertextArea = document.getElementById('ciphertext');
const algorithmSelect = document.getElementById('algorithm');
const keyInput = document.getElementById('key');
const keyGroup = document.getElementById('key-group');
const encryptBtn = document.getElementById('encrypt-btn');
const decryptBtn = document.getElementById('decrypt-btn');
const clearBtn = document.getElementById('clear-btn');
const copyBtn = document.getElementById('copy-btn');
const algorithmInfo = document.getElementById('algorithm-info');
const plaintextError = document.getElementById('plaintext-error');
const algorithmError = document.getElementById('algorithm-error');

// Algorithm descriptions
const algorithmDescriptions = {
    caesar: {
        name: "Caesar Cipher",
        description: "A substitution cipher where each letter is shifted by a fixed number of positions. For example, with shift 3, A becomes D, B becomes E, etc. This is one of the oldest and simplest encryption techniques.",
        keyRequired: true,
        keyType: "number"
    },
    aes: {
        name: "AES (Advanced Encryption Standard)",
        description: "A symmetric encryption algorithm widely used for securing sensitive data. It uses block cipher with key sizes of 128, 192, or 256 bits. AES is the current standard for encryption used by governments and organizations worldwide.",
        keyRequired: true,
        keyType: "text"
    },
    des: {
        name: "DES (Data Encryption Standard)",
        description: "An older symmetric-key algorithm that encrypts data in 64-bit blocks. While historically important, it's now considered insecure due to its short 56-bit key length and has been largely replaced by AES.",
        keyRequired: true,
        keyType: "text"
    },
    base64: {
        name: "Base64 Encoding",
        description: "Not technically encryption, but an encoding scheme that converts binary data into ASCII text. Commonly used for encoding data in emails and URLs. Note: This is NOT secure encryption!",
        keyRequired: false
    },
    sha256: {
        name: "SHA-256 Hash",
        description: "A cryptographic hash function that produces a fixed 256-bit output. Hashing is one-way (cannot be decrypted). Commonly used for password storage and data integrity verification.",
        keyRequired: false,
        oneWay: true
    }
};

// Event Listeners
algorithmSelect.addEventListener('change', handleAlgorithmChange);
encryptBtn.addEventListener('click', handleEncrypt);
decryptBtn.addEventListener('click', handleDecrypt);
clearBtn.addEventListener('click', handleClear);
copyBtn.addEventListener('click', handleCopy);

// Handle algorithm selection change
function handleAlgorithmChange() {
    const algorithm = algorithmSelect.value;
    algorithmError.textContent = '';
    
    if (algorithm && algorithmDescriptions[algorithm]) {
        const info = algorithmDescriptions[algorithm];
        algorithmInfo.innerHTML = `
            <h4>${info.name}</h4>
            <p>${info.description}</p>
            ${info.oneWay ? '<p style="color: #dc3545; font-weight: bold;">This is a one-way hash - decryption is not possible!</p>' : ''}
        `;
        
        // Show/hide key input based on algorithm
        if (info.keyRequired) {
            keyGroup.style.display = 'block';
            keyInput.placeholder = info.keyType === 'number' ? 'Enter shift value (e.g., 3)' : 'Enter encryption key';
        } else {
            keyGroup.style.display = 'none';
        }
        
        // Disable decrypt for one-way hashes
        decryptBtn.disabled = info.oneWay;
        if (info.oneWay) {
            decryptBtn.style.opacity = '0.5';
            decryptBtn.style.cursor = 'not-allowed';
        } else {
            decryptBtn.style.opacity = '1';
            decryptBtn.style.cursor = 'pointer';
        }
    } else {
        algorithmInfo.innerHTML = '<p>Select an encryption algorithm to see its description.</p>';
        keyGroup.style.display = 'none';
        decryptBtn.disabled = false;
        decryptBtn.style.opacity = '1';
    }
}

// Validation
function validateInputs() {
    let isValid = true;
    
    // Clear previous errors
    plaintextError.textContent = '';
    algorithmError.textContent = '';
    
    // Check if plaintext is empty
    if (!plaintextArea.value.trim()) {
        plaintextError.textContent = 'Please enter some text to encrypt.';
        plaintextArea.classList.add('shake');
        setTimeout(() => plaintextArea.classList.remove('shake'), 300);
        isValid = false;
    }
    
    // Check if algorithm is selected
    if (!algorithmSelect.value) {
        algorithmError.textContent = 'Please select an encryption algorithm.';
        algorithmSelect.classList.add('shake');
        setTimeout(() => algorithmSelect.classList.remove('shake'), 300);
        isValid = false;
    }
    
    return isValid;
}

// Encryption Handler
function handleEncrypt() {
    if (!validateInputs()) return;
    
    const plaintext = plaintextArea.value;
    const algorithm = algorithmSelect.value;
    const key = keyInput.value;
    
    try {
        let result = '';
        
        switch (algorithm) {
            case 'caesar':
                if (!key || isNaN(key)) {
                    alert('Please enter a valid shift number for Caesar Cipher');
                    return;
                }
                result = caesarEncrypt(plaintext, parseInt(key));
                break;
                
            case 'aes':
                if (!key) {
                    alert('Please enter an encryption key for AES');
                    return;
                }
                result = CryptoJS.AES.encrypt(plaintext, key).toString();
                break;
                
            case 'des':
                if (!key) {
                    alert('Please enter an encryption key for DES');
                    return;
                }
                result = CryptoJS.DES.encrypt(plaintext, key).toString();
                break;
                
            case 'base64':
                result = btoa(unescape(encodeURIComponent(plaintext)));
                break;
                
            case 'sha256':
                result = CryptoJS.SHA256(plaintext).toString();
                break;
                
            default:
                alert('Invalid algorithm selected');
                return;
        }
        
        ciphertextArea.value = result;
        
        // Visual feedback for successful encryption
        ciphertextArea.style.backgroundColor = '#d4edda';
        setTimeout(() => {
            ciphertextArea.style.backgroundColor = '';
        }, 1000);
        
    } catch (error) {
        alert('Encryption error: ' + error.message);
    }
}

// Decryption Handler
function handleDecrypt() {
    if (!ciphertextArea.value.trim()) {
        alert('Please enter ciphertext to decrypt or encrypt some text first.');
        return;
    }
    
    if (!algorithmSelect.value) {
        alert('Please select the algorithm used for encryption.');
        return;
    }
    
    const ciphertext = ciphertextArea.value;
    const algorithm = algorithmSelect.value;
    const key = keyInput.value;
    
    try {
        let result = '';
        
        switch (algorithm) {
            case 'caesar':
                if (!key || isNaN(key)) {
                    alert('Please enter a valid shift number for Caesar Cipher');
                    return;
                }
                result = caesarDecrypt(ciphertext, parseInt(key));
                break;
                
            case 'aes':
                if (!key) {
                    alert('Please enter the decryption key for AES');
                    return;
                }
                const aesBytes = CryptoJS.AES.decrypt(ciphertext, key);
                result = aesBytes.toString(CryptoJS.enc.Utf8);
                if (!result) {
                    throw new Error('Decryption failed - wrong key or corrupted data');
                }
                break;
                
            case 'des':
                if (!key) {
                    alert('Please enter the decryption key for DES');
                    return;
                }
                const desBytes = CryptoJS.DES.decrypt(ciphertext, key);
                result = desBytes.toString(CryptoJS.enc.Utf8);
                if (!result) {
                    throw new Error('Decryption failed - wrong key or corrupted data');
                }
                break;
                
            case 'base64':
                result = decodeURIComponent(escape(atob(ciphertext)));
                break;
                
            case 'sha256':
                alert('SHA-256 is a one-way hash function - decryption is not possible!');
                return;
                
            default:
                alert('Invalid algorithm selected');
                return;
        }
        
        plaintextArea.value = result;
        
        // Visual feedback for successful decryption
        plaintextArea.style.backgroundColor = '#d4edda';
        setTimeout(() => {
            plaintextArea.style.backgroundColor = '';
        }, 1000);
    } catch (error) {
        alert('Decryption error: ' + error.message);
    }
}

// Caesar Cipher Implementation
function caesarEncrypt(text, shift) {
    // Normalize shift to a value between 0 and 25
    const s = ((shift % 26) + 26) % 26;

    return text.split('').map(char => {
        if (char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const isUpperCase = code >= 65 && code <= 90;
            const base = isUpperCase ? 65 : 97;
            return String.fromCharCode(((code - base + s) % 26) + base);
        }
        return char;
    }).join('');
}

function caesarDecrypt(text, shift) {
    return caesarEncrypt(text, 26 - shift);
}

// Clear Handler
function handleClear() {
    plaintextArea.value = '';
    ciphertextArea.value = '';
    keyInput.value = '';
    plaintextError.textContent = '';
    algorithmError.textContent = '';
}

// Copy to Clipboard Handler
function handleCopy() {
    if (!ciphertextArea.value) {
        alert('Nothing to copy!');
        return;
    }
    
    ciphertextArea.select();
    document.execCommand('copy');
    
    const originalText = copyBtn.textContent;
    copyBtn.textContent = 'Copied!';
    copyBtn.style.background = '#218838';
    
    setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.style.background = '#28a745';
    }, 2000);
}