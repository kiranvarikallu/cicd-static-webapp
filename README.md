# Quiz Website with CI/CD

An interactive quiz website featuring Cloud Computing, Data Analytics, and Full Stack Development questions with multiple difficulty levels.

## Features

- **User Authentication**: Login/Register system
- **Subject Selection**: Choose from Cloud Computing, Data Analytics, or Full Stack
- **Difficulty Levels**: Simple, Moderate, and Hard questions (10 questions each)
- **Animations**: Smooth CSS animations and transitions
- **Responsive Design**: Works on desktop and mobile devices

## Technologies Used

- HTML5
- CSS3 (with animations)
- JavaScript (ES6+)

## CI/CD Pipeline

This project uses GitHub Actions for continuous deployment to GitHub Pages.

### Setup Instructions

1. **Fork or Clone this repository**
2. **Enable GitHub Pages**:
   - Go to your repository settings
   - Scroll to "Pages" section
   - Select "GitHub Actions" as the source
3. **Push to main branch**:
   - The workflow will automatically deploy your site
   - Access your site at: `https://[username].github.io/[repository-name]`

### Workflow Details

- **Trigger**: Push to main branch or pull requests
- **Build**: No build required (static site)
- **Deploy**: Automatically deploys to GitHub Pages

## Local Development

1. Clone the repository
2. Open `quizwebsite.html` in your browser
3. Or run a local server:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000/quizwebsite.html`

## Project Structure

```
quiz-cicd/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── quizwebsite.html
├── quiz.js
├── quiz.css
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).