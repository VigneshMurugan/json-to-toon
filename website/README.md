# JSON to TOON Converter Website

A beautiful, responsive web interface for converting JSON data to TOON (structured, human-readable) format.

## 🌟 Features

- **JSON to TOON Conversion**: Convert JSON data to structured TOON format
- **Format JSON**: Pretty-print JSON with proper indentation
- **Copy to Clipboard**: Easy copying of TOON output
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Error Handling**: Comprehensive validation and user-friendly error messages
- **Modern UI**: Clean, professional interface with smooth animations

## 🚀 Live Demo

Visit the live website: [JSON to TOON Converter](https://json-to-toon-converter.vercel.app)

## 🛠 Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with modern design patterns
- **Fonts**: Inter & JetBrains Mono from Google Fonts
- **Deployment**: Vercel

## 📱 TOON Format

TOON is a structured, human-readable representation of JSON data:

### Examples

**Simple Object:**
```
name: John
age: 30
```

**Nested Object:**
```
user:
  name: John
  age: 30
```

**Array of Primitives:**
```
tags: [3]: alpha,beta,gamma
```

**Array of Objects:**
```
items: [2,]{id,name}:
  1,Item1
  2,Item2
```

## 🏗 Local Development

1. Clone the repository
2. Navigate to the website directory
3. Start a local server:
   ```bash
   python3 -m http.server 8080
   ```
4. Open `http://localhost:8080` in your browser

## 📦 Deployment

This website is deployed on Vercel with automatic deployments from the main branch.

## 📄 License

MIT License - see the [LICENSE](../LICENSE) file for details.

## 🔗 Related

- [json-to-toon npm package](https://www.npmjs.com/package/json-to-toon) - The core library powering this converter
