# JSON to TOON Converter - React App

A modern React application for converting JSON data to TOON (structured, human-readable) format, built with TypeScript and powered by the [`json-to-toon`](https://www.npmjs.com/package/json-to-toon) npm package.

## 🌟 Features

- **JSON to TOON Conversion**: Convert JSON data to structured TOON format
- **Modern React Architecture**: Built with TypeScript and React hooks
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Google AdSense Integration**: Ready for monetization with strategic ad placements
- **Vercel Analytics**: Built-in performance and usage tracking
- **Real-time Conversion**: Instant feedback and error handling
- **Copy to Clipboard**: Easy sharing of TOON output
- **Format JSON**: Pretty-print JSON with proper indentation

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/vigneshmurugan/json-to-toon.git
cd json-to-toon/react-website

# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

## 📦 Dependencies

### Core Dependencies
- **React 19.2.0**: Modern React with latest features
- **TypeScript**: Type-safe development
- **json-to-toon**: Our published npm package for conversion logic
- **@vercel/analytics**: Performance and usage analytics

### Development Dependencies
- **Create React App**: Zero-config React setup
- **Testing Library**: Comprehensive testing utilities
- **ESLint**: Code quality and consistency

## 🛠 Available Scripts

### `npm start`
Runs the app in development mode with hot reloading.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder with optimizations.

### `npm run eject`
**Note: This is a one-way operation!** Ejects from Create React App for full configuration control.

## 🎯 TOON Format

TOON is a structured, human-readable representation of JSON data:

### Examples

**Simple Object:**
```
name: John
age: 30
```

**Array of Objects:**
```
users: [2,]{id,name}:
  1,John
  2,Jane
```

**Nested Structure:**
```
metadata:
  version: 1
  author: test
items: [3]: alpha,beta,gamma
```

## 🔧 Configuration

### Google AdSense Setup
1. Get your AdSense Publisher ID
2. Update `public/index.html` with your publisher ID
3. Configure ad slots in `AdBanner` component
4. Deploy and wait for approval

### Vercel Analytics
Analytics are automatically enabled via the `@vercel/analytics` package when deployed to Vercel.

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Other Platforms
```bash
# Build for production
npm run build

# Deploy the 'build' folder to your hosting provider
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # App header
│   ├── Converter.tsx   # Main conversion logic
│   ├── InfoSection.tsx # Information cards
│   ├── Footer.tsx      # App footer
│   ├── AdBanner.tsx    # Google AdSense integration
│   └── ErrorMessage.tsx# Error handling
├── App.tsx             # Main app component
├── App.css             # Global styles
└── index.tsx           # React entry point
```

## 🎨 Styling

The app uses modern CSS with:
- **Gradient backgrounds** for visual appeal
- **Glassmorphism effects** for modern UI
- **Responsive grid layouts** for all screen sizes
- **Smooth animations** for better UX
- **Professional typography** with Inter and JetBrains Mono fonts

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

## 📄 License

MIT License - see the [LICENSE](../json-to-toon/LICENSE) file for details.

## 🔗 Related Links

- **NPM Package**: [json-to-toon](https://www.npmjs.com/package/json-to-toon)
- **GitHub Repository**: [json-to-toon](https://github.com/vigneshmurugan/json-to-toon)
- **Live Demo**: [JSON to TOON Converter](https://json-to-toon-converter.vercel.app)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

Built with ❤️ using [json-to-toon](https://www.npmjs.com/package/json-to-toon) npm package
