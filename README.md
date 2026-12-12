# ✅ Form Validator

A signup form with real-time validation, an animated password strength meter and a success screen. Built to show how clean client-side validation feels in a modern UI.

![Form Validator screenshot](screenshot.png)

## ✨ Features
- Validation for name, email, phone (10 digits) and password
- Errors appear on blur with a shake animation
- Green "Looks good" feedback when a field is valid
- Live password strength bar and rule checklist (length, uppercase, number, symbol)
- Phone field only accepts digits
- Submit button stays disabled until every field is valid
- Animated loading state and success screen

## 🛠 Tech Stack
- HTML5, CSS3 (gradients, keyframes, backdrop blur)
- Vanilla JavaScript (regular expressions, DOM events)

## 🚀 How to Run
1. Open `index.html` in your browser.
2. Try typing a short password to see the rules update.

## 📂 Structure
```
06-form-validator/
├── index.html
├── README.md
└── screenshot.png
```

## 🧠 What You Learn
- Writing reusable validator functions
- Showing errors only after the user touches a field (better UX)
- Toggling state classes for animations
- Enabling and disabling a submit button based on form state
