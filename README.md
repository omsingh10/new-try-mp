# Dyslexia Sparkle ✨

An interactive learning platform designed for children with dyslexia. This application provides engaging modules to help children learn reading, spelling, and vocabulary in a fun and accessible way.

## Features

- 🧪 **Assessment Test**: Evaluate learning progress with interactive quizzes
- ✏️ **Spelling World**: Practice spelling with visual aids and hints
- 🎴 **Flash Cards**: Learn the alphabet with interactive flashcards
- 🎮 **VR Playground**: Explore 3D shapes in a virtual environment
- 🎤 **Voice Practice**: Train pronunciation skills
- 📚 **Story Mode**: Generate and listen to AI-powered stories
- 📊 **Progress Tracking**: Monitor achievements and improvements
- ♿ **Accessibility Settings**: Customizable themes, fonts, and text sizes

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd my_try
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will open in your browser at `http://localhost:3000`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## API Configuration

This application uses Google's Gemini AI API. To enable AI features:

1. Get an API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add your API key to the `geminiAPI.js` file in `src/utils/`

## Technologies Used

- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Styling
- **A-Frame**: VR/3D graphics
- **Google Gemini API**: AI-powered story generation and text-to-speech
- **Web Speech API**: Voice synthesis

## Project Structure

```
my_try/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   ├── utils/          # Utility functions and API helpers
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Project dependencies
├── vite.config.js      # Vite configuration
└── tailwind.config.js  # Tailwind CSS configuration
```

## License

This project is open source and available for educational purposes.

## Support

For questions or issues, please open an issue in the repository.
