// Real Scrappa Service using scrappa-nodejs-prod
// This uses the actual scrappa-nodejs-prod package for real API testing

import { ScrappaClient } from 'scrappa-nodejs-prod'

class ScrappaService {
  constructor() {
    this.client = null
    this.mapsClient = null
    this.searchClient = null
    this.imagesClient = null
    this.translateClient = null
    this.youtubeClient = null
    this.isInitialized = false
    this.apiKey = null
    this.baseUrl = 'https://app.scrappa.co/api'
  }

  /**
   * Initialize the Scrappa client with API key
   * @param {string} apiKey - The API key for Scrappa
   * @param {string} baseUrl - Optional base URL (defaults to production)
   */
  initialize(apiKey, baseUrl = 'https://app.scrappa.co/api') {
    if (!apiKey) {
      throw new Error('API key is required')
    }

    this.apiKey = apiKey
    this.baseUrl = baseUrl || 'https://app.scrappa.co/api' // Force correct URL
    this.isInitialized = true
    
    console.log('Service baseUrl set to:', this.baseUrl)
    
    // Create the real Scrappa client
    const clientConfig = {
      apiKey: this.apiKey,
      baseUrl: this.baseUrl,
      timeout: 30000
    }
    
    console.log('🔧 Creating ScrappaClient with config:')
    console.log('  - apiKey:', this.apiKey ? '***' + this.apiKey.slice(-4) : 'MISSING')
    console.log('  - baseUrl:', this.baseUrl)
    console.log('  - timeout:', 30000)
    
    this.client = new ScrappaClient(clientConfig)

    // Initialize all client modules
    this.mapsClient = this.client.maps
    this.searchClient = this.client.googleSearch
    this.imagesClient = this.client.googleImages
    this.translateClient = this.client.googleTranslate
    this.youtubeClient = this.client.youtube
  }

  /**
   * Check if the service is initialized
   */
  checkInitialized() {
    if (!this.isInitialized || !this.client) {
      throw new Error('ScrappaService not initialized. Call initialize() first.')
    }
  }

  // ===================
  // Real API Methods (using scrappa-nodejs-prod)
  // ===================

  // ===================
  // Google Maps Methods
  // ===================

  /**
   * Google Maps Autocomplete
   */
  async mapsAutocomplete(query) {
    this.checkInitialized()
    try {
      const response = await this.mapsClient.autoComplete(query)
      return { success: true, data: response }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  /**
   * Google Maps Advanced Search
   */
  async mapsAdvancedSearch(query, params = {}) {
    this.checkInitialized()
    try {
      const response = await this.mapsClient.advancedSearch(query, params)
      return { success: true, data: response }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  /**
   * Google Maps Simple Search
   */
  async mapsSimpleSearch(query) {
    this.checkInitialized()
    try {
      const response = await this.mapsClient.simpleSearch(query)
      return { success: true, data: response }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  /**
   * Google Maps Business Details
   */
  async mapsBusinessDetails(businessId) {
    this.checkInitialized()
    try {
      const response = await this.mapsClient.businessDetails(businessId)
      return { success: true, data: response }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  /**
   * Google Maps Reviews
   */
  async mapsReviews(businessId, params = {}) {
    this.checkInitialized()
    try {
      const response = await this.mapsClient.googleReviews(businessId, params)
      return { success: true, data: response }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  /**
   * Google Maps Single Review
   */
  async mapsSingleReview(reviewId, businessId) {
    this.checkInitialized()
    try {
      const response = await this.mapsClient.googleSingleReview({
        review_id: reviewId,
        business_id: businessId
      })
      return { success: true, data: response }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  // ===================
  // Google Search Methods
  // ===================

  /**
   * Google Web Search
   */
  async googleSearch(query, params = {}) {
    this.checkInitialized()
    try {
      const response = await this.searchClient.search(query, params)
      return { success: true, data: response }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  // ===================
  // Google Images Methods
  // ===================

  /**
   * Google Images Search
   */
  async googleImages(query, params = {}) {
    this.checkInitialized()
    try {
      const response = await this.imagesClient.images(query, params)
      return { success: true, data: response }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  // ===================
  // Google Translate Methods
  // ===================

  /**
   * Google Translate
   */
  async googleTranslate(text, source, target) {
    this.checkInitialized()
    try {
      const response = await this.translateClient.translate({ text, source, target })
      return { success: true, data: response }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  // ===================
  // YouTube Methods
  // ===================

  /**
   * YouTube Video Info
   */
  async youtubeVideo(url) {
    this.checkInitialized()
    try {
      const response = await this.youtubeClient.video(url)
      return { success: true, data: response }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  // ===================
  // Utility Methods
  // ===================

  /**
   * Get client configuration
   */
  getConfig() {
    this.checkInitialized()
    return {
      apiKey: this.client.getApiKey(),
      baseUrl: this.client.getBaseUrl(),
      timeout: this.client.getTimeout()
    }
  }

  /**
   * Update API key
   */
  updateApiKey(apiKey) {
    this.checkInitialized()
    this.apiKey = apiKey
    this.client.setApiKey(apiKey)
  }

  /**
   * Update base URL
   */
  updateBaseUrl(baseUrl) {
    this.checkInitialized()
    this.baseUrl = baseUrl
    this.client.setBaseUrl(baseUrl)
  }
}

// Export singleton instance
export default new ScrappaService()
