# passwordstrenghtchecker
The Advanced Password Entropy Calculator is a lightweight, responsive web application designed to evaluate the cryptographic strength of passwords. Instead of relying on arbitrary "weak/strong" metrics, it calculates the exact inform# Advanced Password Entropy Calculator

An elegant, client-side cryptographic strength analytics dashboard that calculates password entropy, tracks character pool sizes, and estimates brute-force crack times in real time.

Live Demo: [https://passwordstrenghtchecker.netlify.app/](https://passwordstrenghtchecker.netlify.app/)

## Features

- **Entropy Metric (Bits):** Computes exact mathematical entropy to give an unbiased assessment of password strength.
- **Dynamic Pool Detection:** Tracks character sets including Uppercase (A-Z), Lowercase (a-z), Numeric Digits (0-9), and Special Symbols (!@#$).
- **Crack Time Analytics:** Provides real-time estimations of brute-force vulnerabilities.
- **Instant Secure Generator:** Generate highly secure, randomized passwords with a single click.
- **100% Client-Side:** No data is sent to a server. Your password analytics happen entirely inside your browser.

##  How It Works
Password entropy is calculated using the standard cryptographic formula:

$$E = L \times \log_2(R)$$

Where:
- **$E$** = Entropy in bits
- **$L$** = Length of the password
- **$R$** = Size of the character pool (e.g., 26 for lowercase, 10 for digits, etc.)

Higher entropy bits represent exponentially stronger resistance against brute-force attacks.

##  Tech Stack

- **HTML5** - Semantic structure
- **CSS3** - Modern, responsive dark-themed dashboard UI
- **JavaScript** - Real-time calculation and password generation logic



