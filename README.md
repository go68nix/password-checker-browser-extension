this project is a browser extension that allows you to put in a password and to get a score out of it on its strength
based on the entropy , predictability and pool used it returns a score with advises on how to change it

to do so lets understand first what entropy is 
Theoretical Background
1. Password Entropy

Entropy measures the uncertainty (randomness) of a password in bits.

Formula:

Entropy = length × log2(pool size)

Entropy=length×log2(pool size)

where:


length = number of characters in the password

pool size = number of possible characters used (e.g. 26 lowercase, 26 uppercase, 10 digits, ~33 symbols)

Example:

Password "abc123"

pool size = 26 (lowercase) + 10 (digits) = 36

entropy = 6 × log2(36)
6×log2(36) ≈ 31 bits → Weak

2. Interpreting Entropy

Approximate guidelines:

< 40 bits → Weak (easy to brute-force)

40–60 bits → Fair (moderate security)

60–80 bits → Strong (good for most cases)

80+ bits → Very Strong (highly resistant to brute-force)

3. Unpredictability vs. Entropy

Entropy only considers length and character variety.

But humans often choose predictable patterns (Password123!, qwerty, abcabc).

A truly strong password must be both:

High entropy (long + diverse characters)

Unpredictable (not dictionary words, common phrases, or patterns).

therefore i added a common password detection that detect if the password used is among the most commonly used passwords this year according to an mit research

 How the Extension Works
1. Detecting Password Fields

The extension injects a script (content.js) that finds all <input type="password"> elements on a page.

2. Calculating Entropy

It checks which character groups the password uses:

Lowercase → +26

Uppercase → +26

Digits → +10

Symbols → +33

Uses the entropy formula to compute strength.

3. Strength Levels

A function maps entropy to human-friendly labels:

Weak (red)

Fair (orange)

Strong (green)

Very Strong (dark green)

4. Displaying Results

A small <div> is injected under the password field.

It updates in real time as you type.
