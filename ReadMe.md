# Web-Based Text Encryption Tool

A single-page web application that allows users to encrypt and decrypt text using multiple encryption algorithms. Built as an educational project to demonstrate cryptographic concepts.

## 📋 Features

### Core Features
- User-friendly interface with text input and output areas
- Multiple encryption algorithms:
   - **Caesar Cipher** - Classic substitution cipher
   - **AES** (Advanced Encryption Standard) - Industry-standard encryption
   - **DES** (Data Encryption Standard) - Legacy encryption algorithm
   - **Base64** - Encoding scheme
   - **SHA-256** - Cryptographic hash function
- Input validation (prevents empty inputs)
- Algorithm selection with descriptions

### Bonus Features
- **Decryption functionality** - Decrypt encrypted messages (except SHA-256)
- **Hashing option** - SHA-256 one-way hash
- **Copy to clipboard** - Easy copying of encrypted text
- **Responsive design** - Works on mobile and desktop
- **Real-time algorithm information** - Learn about each algorithm

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser!

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/SamahaMunir/web-text-encryption-tool.git
cd web-text-encryption-tool
```

2. **Open the application:**
   - Simply double-click `index.html` or
   - Open it in your browser: `File > Open > index.html`

### Using GitHub Pages (Optional)
1. Go to your repository settings
2. Navigate to "Pages" section
3. Select "main" branch as source
4. Your site will be published at: `https://SamahaMunir.github.io/web-text-encryption-tool/`

## How to Use

1. **Enter Text**: Type or paste your message in the "Enter Text" box
2. **Select Algorithm**: Choose an encryption method from the dropdown
3. **Enter Key** (if required): For Caesar, AES, and DES algorithms
   - Caesar: Enter a number (e.g., 3)
   - AES/DES: Enter any secret key
4. **Encrypt**: Click the "Encrypt" button
5. **Copy Result**: Use the "Copy to Clipboard" button
6. **Decrypt**: Switch to decrypt mode and reverse the process

### Example Usage

**Caesar Cipher Example:**
```
Plain Text: "Hello World"
Algorithm: Caesar Cipher
Key: 3
Result: "Khoor Zruog"
```

**AES Example:**
```
Plain Text: "Secret Message"
Algorithm: AES
Key: "mySecretPassword123"
Result: "U2FsdGVkX1+..." (encrypted string)
```

## Technical Details

### Tech Stack
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Encryption Library**: CryptoJS 4.1.1
- **No backend required** - Pure client-side implementation

### Project Structure
```
web-text-encryption-tool/
├── index.html          # Main HTML structure
├── styles.css          # Styling and animations
├── script.js           # Encryption logic and UI handlers
├── README.md          # Project documentation
└── REPORT.md          # Technical report on encryption
```

### Algorithms Explained

| Algorithm | Type | Key Required | Reversible | Security Level |
|-----------|------|--------------|------------|----------------|
| Caesar Cipher | Substitution | Yes (Number) | Yes | Very Low |
| AES | Symmetric | Yes (Text) | Yes | High |
| DES | Symmetric | Yes (Text) | Yes | Low (deprecated) |
| Base64 | Encoding | No | Yes | None (not encryption) |
| SHA-256 | Hash | No | No | High (one-way) |

## Security Notice

**Important**: This tool is designed for **educational purposes only**. 

- Do not use for protecting sensitive or real-world data
- Client-side encryption can be inspected via browser dev tools
- Keys are not securely stored
- For production use, implement server-side encryption with proper key management

## Browser Compatibility

| Browser | Supported |
|---------|-----------|
| Chrome | Yes |
| Firefox | Yes |
| Safari | Yes |
| Edge | Yes |
| IE 11 | No |
## Screenshots

### Main Interface
The application features a clean, modern interface with gradient backgrounds and intuitive controls.

### Mobile Responsive
Fully responsive design that works seamlessly on smartphones and tablets.

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Samaha Munir**
- GitHub: [@SamahaMunir](https://github.com/SamahaMunir)
- Project Date: October 2025

## Acknowledgments

- CryptoJS library for encryption implementations
- MDN Web Docs for cryptography concepts
- Inspiration from various online encryption tools

## Additional Resources

- [CryptoJS Documentation](https://cryptojs.gitbook.io/docs/)
- [Understanding Encryption](https://en.wikipedia.org/wiki/Encryption)
- [NIST Cryptographic Standards](https://csrc.nist.gov/)

---

**Made with love for learning cryptography concepts**