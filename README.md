# Scrappa Test App

A comprehensive Vue.js application for testing the `scrappa-nodejs-prod` package. This app provides an interactive web interface to test all available API endpoints including Google Search, Google Images, Google Maps, Google Translate, and YouTube.

**Note:** This application uses mock data to simulate the scrappa-nodejs-prod package responses, making it perfect for testing the UI and understanding the expected data structures without requiring actual API calls.

## 🚀 Features

- **Interactive Testing Interface** - Test all scrappa-nodejs-prod endpoints through a user-friendly web interface
- **Mock API Testing** - Simulate API calls with realistic mock data and see results instantly
- **Comprehensive Coverage** - Supports all available endpoints:
  - Google Search API
  - Google Images API
  - Google Maps API (Autocomplete, Advanced Search, Business Details, Reviews)
  - Google Translate API
  - YouTube API
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Error Handling** - Proper error handling and user feedback
- **Result Visualization** - Clean display of API responses with formatted data
- **Example Data** - Pre-filled examples for quick testing

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- No API key required (uses mock data)

## 🛠️ Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd scrappa-test-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## 🔧 Configuration

1. **Open the app** in your browser
2. **Configure the mock settings** on the home page:
   - Enter any API key (for demonstration purposes)
   - Set the base URL (default: `https://api.scrappa.com`)
   - Click "Initialize Service"

**Note:** Since this app uses mock data, any API key will work for demonstration purposes.

## 📱 Usage

### Home Page
- Configure your API settings
- View available endpoints
- Navigate to different API testing sections

### Google Search
- Enter search queries
- Configure language, number of results, page, time range
- View organic search results with snippets and metadata

### Google Images
- Search for images with pagination support
- View image thumbnails and metadata
- Click images to view full-size versions
- Navigate through multiple pages of results

### Google Maps
- **Autocomplete**: Get place suggestions as you type
- **Advanced Search**: Search with location, zoom, and limit parameters
- **Business Details**: Get detailed information about specific businesses
- **Reviews**: Retrieve and view business reviews with sorting options

### Google Translate
- Translate text between different languages
- Support for 15+ languages including auto-detection
- Quick example translations
- Confidence scores for translations

### YouTube
- Get detailed video information from YouTube URLs
- Support for both youtu.be and youtube.com URLs
- View video metadata, statistics, and descriptions
- Example URLs for quick testing

## 🏗️ Project Structure

```
scrappa-test-app/
├── public/
├── src/
│   ├── assets/
│   │   └── style.css          # Global styles
│   ├── components/            # Reusable components (if any)
│   ├── services/
│   │   └── scrappaService.js  # API service layer
│   ├── views/
│   │   ├── Home.vue           # Home page with configuration
│   │   ├── GoogleSearch.vue   # Google Search testing
│   │   ├── GoogleImages.vue   # Google Images testing
│   │   ├── GoogleMaps.vue     # Google Maps testing
│   │   ├── GoogleTranslate.vue # Google Translate testing
│   │   └── YouTube.vue        # YouTube testing
│   ├── App.vue                # Main app component
│   └── main.js                # App entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🔌 API Service

The `scrappaService.js` file provides a clean interface to the scrappa-nodejs-prod package:

```javascript
import scrappaService from './services/scrappaService'

// Initialize the service
scrappaService.initialize('your-api-key', 'https://api.scrappa.com')

// Use the service
const response = await scrappaService.googleSearch('search query')
if (response.success) {
  console.log(response.data)
} else {
  console.error(response.error)
}
```

## 🎨 Styling

The app uses a modern, responsive design with:
- CSS Grid and Flexbox for layouts
- Custom CSS variables for consistent theming
- Mobile-first responsive design
- Smooth animations and transitions
- Clean, professional UI components

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📦 Dependencies

- **Vue 3** - Progressive JavaScript framework
- **Vue Router** - Official router for Vue.js
- **Vite** - Fast build tool and dev server
- **scrappa-nodejs-prod** - The package being tested
- **Axios** - HTTP client for API requests

## 🔍 Testing Different Scenarios

### Google Search
- Try different search queries
- Test various languages
- Experiment with time ranges
- Test pagination

### Google Images
- Search for different types of images
- Test pagination
- Try different page numbers
- View full-size images

### Google Maps
- Test autocomplete with different queries
- Try advanced search with coordinates
- Test business details with real place IDs
- Retrieve reviews with different sorting options

### Google Translate
- Test different language pairs
- Try auto-detection
- Test with various text lengths
- Use the quick examples

### YouTube
- Test with different video URLs
- Try both youtu.be and youtube.com formats
- Test with various video types
- Use the example URLs

## 🐛 Troubleshooting

### Common Issues

1. **API Key Not Working**
   - Ensure you have a valid API key
   - Check the base URL is correct
   - Verify the API key is properly configured

2. **CORS Issues**
   - Make sure you're running the app locally
   - Check if the API supports CORS for your domain

3. **Build Issues**
   - Ensure all dependencies are installed
   - Check Node.js version compatibility
   - Clear node_modules and reinstall if needed

### Error Messages

- **"ScrappaService not initialized"** - Configure your API key on the home page
- **"API key is required"** - Enter a valid API key
- **"Search query is required"** - Fill in the required search fields
- **Network errors** - Check your internet connection and API endpoint

## 📄 License

This project is licensed under the MIT License - see the package.json file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues related to:
- **This test app**: Create an issue in this repository
- **scrappa-nodejs-prod package**: Contact the package maintainers
- **Scrappa API**: Contact Scrappa support

## 🔄 Updates

This test app is designed to work with the latest version of scrappa-nodejs-prod. When the package is updated, you may need to:

1. Update the package dependency
2. Check for any breaking changes
3. Update the test app if necessary

---

**Happy Testing! 🎉**
