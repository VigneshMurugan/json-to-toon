# JSON to TOON Converter

A comprehensive TypeScript library and web application for converting JSON data to TOON (structured, human-readable) format.

## 🌟 Features

- **📦 NPM Package**: TypeScript library published on npm
- **🌐 Web Application**: Beautiful, responsive web interface
- **🔄 Bidirectional Conversion**: JSON ↔ TOON format support
- **📱 Responsive Design**: Works on all devices
- **🧪 Fully Tested**: Comprehensive test suite
- **📚 Well Documented**: Complete API documentation

## 🚀 Quick Start

### NPM Package

```bash
npm install json-to-toon
```

```typescript
import { toToon, fromToon } from 'json-to-toon';

const json = {
  metadata: { version: 1, author: "test" },
  items: [
    { id: 1, name: "Item1" },
    { id: 2, name: "Item2" }
  ],
  tags: ["alpha", "beta", "gamma"]
};

const toon = toToon(json);
console.log(toon);
// Output:
// metadata:
//   version: 1
//   author: test
// items:
//   [2,]{id,name}:
//     1,Item1
//     2,Item2
// tags:
//   [3]: alpha,beta,gamma
```

### Web Application

Visit the live web app: **[JSON to TOON Converter](https://json-to-toon-converter-herr2e9t0-vigneshmurugans-projects.vercel.app)**

## 📁 Project Structure

```
├── json-to-toon/          # NPM package source
│   ├── src/               # TypeScript source code
│   ├── dist/              # Compiled JavaScript
│   ├── __tests__/         # Test files
│   └── package.json       # Package configuration
├── website/               # Web application
│   ├── index.html         # Main HTML file
│   ├── styles.css         # Styling
│   ├── converter.js       # JavaScript logic
│   └── vercel.json        # Vercel configuration
└── README.md              # This file
```

## 🎯 TOON Format Specification

TOON is a structured, human-readable representation of JSON data:

### Basic Types
- `null` → `null`
- `true` → `true`
- `false` → `false`
- Numbers → Plain numbers (e.g., `42`, `3.14`)
- Strings → Plain strings (e.g., `hello`)

### Arrays
- Simple arrays → `[count]: value1,value2,value3`
- Object arrays with consistent structure → `[count,]{key1,key2}: value1,value2`

### Objects
- Simple objects → Key-value pairs with indentation
- Nested objects → Hierarchical structure with proper indentation

## 🛠 Development

### NPM Package

```bash
cd json-to-toon
npm install
npm test
npm run build
```

### Website

```bash
cd website
python3 -m http.server 8080
# Visit http://localhost:8080
```

## 📦 Published Packages

- **NPM**: [json-to-toon](https://www.npmjs.com/package/json-to-toon)
- **Website**: [Live Demo](https://json-to-toon-converter-herr2e9t0-vigneshmurugans-projects.vercel.app)

## 🧪 Testing

The library includes comprehensive tests covering:
- Basic type conversion
- Array handling (simple and structured)
- Object conversion (nested and flat)
- Round-trip conversion validation
- Error handling

```bash
cd json-to-toon
npm test
```

## 📄 License

MIT License - see the [LICENSE](json-to-toon/LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/vigneshmurugan/json-to-toon/issues)
- **NPM Package**: [json-to-toon](https://www.npmjs.com/package/json-to-toon)
- **Live Demo**: [Web Converter](https://json-to-toon-converter-herr2e9t0-vigneshmurugans-projects.vercel.app)

---

Built with ❤️ by [Vignesh Murugan](https://github.com/vigneshmurugan)
