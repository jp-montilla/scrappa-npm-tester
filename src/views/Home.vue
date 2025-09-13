<template>
  <div class="home">
    <div class="hero-section">
      <h1>Welcome to Scrappa Test App</h1>
      <p class="hero-description">
        Test all the endpoints of the scrappa-nodejs-prod package in an interactive web interface.
      </p>
    </div>

    <div class="config-section">
      <div class="card">
        <h2>🔧 Configuration</h2>
        <p>Configure your API settings before testing the endpoints.</p>

        <div class="form-group">
          <label for="apiKey" class="form-label">API Key *</label>
          <input type="password" id="apiKey" v-model="apiKey" class="form-control"
            placeholder="Enter your Scrappa API key" :class="{ 'is-invalid': apiKeyError }" />
          <div v-if="apiKeyError" class="invalid-feedback">{{ apiKeyError }}</div>
        </div>

        <div class="form-group">
          <label for="baseUrl" class="form-label">Base URL</label>
          <input type="url" id="baseUrl" v-model="baseUrl" class="form-control"
            placeholder="https://app.scrappa.co/api" />
        </div>

        <button @click="initializeService" class="btn" :disabled="loading">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Initializing...' : 'Initialize Service' }}
        </button>

        <div v-if="initMessage" class="alert" :class="initMessage.type">
          {{ initMessage.text }}
        </div>
      </div>
    </div>

    <div class="endpoints-section">
      <h2>🚀 Available Endpoints</h2>
      <div class="endpoints-grid">
        <div class="endpoint-card">
          <div class="endpoint-icon">🔍</div>
          <h3>Google Search</h3>
          <p>Search the web using Google's search engine</p>
          <router-link to="/google-search" class="btn btn-secondary">Test API</router-link>
        </div>

        <div class="endpoint-card">
          <div class="endpoint-icon">🖼️</div>
          <h3>Google Images</h3>
          <p>Search for images using Google Images</p>
          <router-link to="/google-images" class="btn btn-secondary">Test API</router-link>
        </div>

        <div class="endpoint-card">
          <div class="endpoint-icon">🗺️</div>
          <h3>Google Maps</h3>
          <p>Search places, get business details, and reviews</p>
          <router-link to="/google-maps" class="btn btn-secondary">Test API</router-link>
        </div>

        <div class="endpoint-card">
          <div class="endpoint-icon">🌐</div>
          <h3>Google Translate</h3>
          <p>Translate text between different languages</p>
          <router-link to="/google-translate" class="btn btn-secondary">Test API</router-link>
        </div>

        <div class="endpoint-card">
          <div class="endpoint-icon">📺</div>
          <h3>YouTube</h3>
          <p>Get video information from YouTube URLs</p>
          <router-link to="/youtube" class="btn btn-secondary">Test API</router-link>
        </div>
      </div>
    </div>

    <div class="info-section">
      <div class="card">
        <h2>📚 Package Information</h2>
        <div class="info-grid">
          <div class="info-item">
            <strong>Package:</strong> scrappa-nodejs-prod
          </div>
          <div class="info-item">
            <strong>Version:</strong> 1.0.0
          </div>
          <div class="info-item">
            <strong>TypeScript:</strong> Yes
          </div>
          <div class="info-item">
            <strong>Dependencies:</strong> axios
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import scrappaService from '../services/scrappaService'

export default {
  name: 'Home',
  data() {
    return {
      apiKey: '',
      baseUrl: 'https://app.scrappa.co/api',
      loading: false,
      apiKeyError: '',
      initMessage: null
    }
  },
  methods: {
    async initializeService() {
      this.loading = true
      this.apiKeyError = ''
      this.initMessage = null

      try {
        if (!this.apiKey.trim()) {
          this.apiKeyError = 'API key is required'
          return
        }

        scrappaService.initialize(this.apiKey, this.baseUrl)

        this.initMessage = {
          type: 'alert-success',
          text: '✅ Service initialized successfully! You can now test the API endpoints.'
        }

        // Store in localStorage for persistence
        localStorage.setItem('scrappa_api_key', this.apiKey)
        localStorage.setItem('scrappa_base_url', this.baseUrl)

      } catch (error) {
        this.initMessage = {
          type: 'alert-danger',
          text: `❌ Error initializing service: ${error.message}`
        }
      } finally {
        this.loading = false
      }
    }
  },
  mounted() {
    // Load saved configuration
    const savedApiKey = localStorage.getItem('scrappa_api_key')
    const savedBaseUrl = localStorage.getItem('scrappa_base_url')

    if (savedApiKey) {
      this.apiKey = savedApiKey
    }
    if (savedBaseUrl) {
      // Force correct URL regardless of what's saved
      this.baseUrl = 'https://app.scrappa.co/api'
      console.log('🔧 Forced baseUrl to correct value:', this.baseUrl)
    }
  }
}
</script>

<style scoped>
.home {
  max-width: 1000px;
  margin: 0 auto;
}

.hero-section {
  text-align: center;
  margin-bottom: 3rem;
}

.hero-section h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.hero-description {
  font-size: 1.2rem;
  color: #6c757d;
  max-width: 600px;
  margin: 0 auto;
}

.config-section {
  margin-bottom: 3rem;
}

.endpoints-section {
  margin-bottom: 3rem;
}

.endpoints-section h2 {
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
}

.endpoints-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.endpoint-card {
  background: white;
  border-radius: 0.5rem;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.endpoint-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.endpoint-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.endpoint-card h3 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.endpoint-card p {
  color: #6c757d;
  margin-bottom: 1.5rem;
}

.info-section {
  margin-bottom: 2rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.info-item {
  padding: 0.5rem 0;
  border-bottom: 1px solid #e9ecef;
}

.info-item:last-child {
  border-bottom: none;
}

@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 2rem;
  }

  .endpoints-grid {
    grid-template-columns: 1fr;
  }
}
</style>
