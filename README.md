# Funny Insult Generator

A web application that generates random, family-friendly insults using vegetables, fruits, and absurd names. Perfect for adding some humor to your day without being mean-spirited!

## 🔗 Live Demo

**[https://bouldouklu.github.io/funny-insult-generator](https://bouldouklu.github.io/funny-insult-generator/)**

*Hosted on GitHub Pages for free - no downloads needed!*

## 🌟 Features

- **Random Insult Generation**: Combines adjectives, vegetables, fruits, and silly names
- **Copy to Clipboard**: Easy sharing with one-click copying
- **Keyboard Shortcuts**: Quick generation and copying with keyboard
- **Bounce Animations**: Fun visual feedback when generating new insults
- **Family-Friendly**: All insults are silly and harmless

## 🚀 Demo

Generate insults like:
- "You absolute soggy broccoli!"
- "What a rotten Snickerdoodle you are!"
- "You're nothing but a wilted McSquishface!"
- "Listen up, moldy turnip!"

## 🛠️ Technologies Used

- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern styling with Flexbox, gradients, and animations
- **Vanilla JavaScript**: No frameworks, just pure JS
- **Responsive Design**: Mobile-first approach
- **Modern Web APIs**: Clipboard API for copying functionality

## 📁 Project Structure

```
funny-insult-generator/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # JavaScript logic and functionality
└── README.md          # This file
```

## ⌨️ Keyboard Shortcuts

- **Enter** or **Space**: Generate a new insult
- **C**: Copy the current insult to clipboard

## 🎨 Customization

### Adding More Insult Components

Edit `script.js` and add items to these arrays:

```javascript
// Add more adjectives
const adjectives = [
    'soggy', 'moldy', 'rotten', 'wilted',
    // Add your new adjectives here
];

// Add more vegetables
const vegetables = [
    'broccoli', 'cabbage', 'turnip',
    // Add your new vegetables here
];

// Add more fruits
const fruits = [
    'banana', 'grape', 'apple',
    // Add your new fruits here
];

// Add more absurd names
const absurdNames = [
    'McSquishface', 'Wobblybottom',
    // Add your new silly names here
];
```

### Customizing Insult Templates

Modify the `insultTemplates` array in `script.js`:

```javascript
const insultTemplates = [
    "You absolute {adjective} {item}!",
    "What a {adjective} {item} you are!",
    // Add your own templates here
];
```

## 🤝 Contributing

This is a learning project, but contributions are welcome! Here are some ideas:

### Enhancement Ideas
- [ ] Add sound effects
- [ ] Include more insult categories (animals, objects, etc.)
- [ ] Add insult history/favorites
- [ ] Include different insult intensities (mild, medium, wild)
- [ ] Add multilingual support

### How to Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes and test them
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to your branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request
7. **Your changes will automatically deploy** to GitHub Pages once merged!

## 🐛 Known Issues

- None currently! If you find any bugs, please open an issue.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Have fun generating silly insults! Remember, it's all in good fun! 🎉**