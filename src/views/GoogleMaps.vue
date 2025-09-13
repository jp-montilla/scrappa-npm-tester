<template>
  <div class="google-maps">
    <div class="page-header">
      <h1>🗺️ Google Maps API</h1>
      <p>Test all Google Maps endpoints including search, business details, and reviews</p>
    </div>

    <div class="tabs">
      <button v-for="tab in tabs" :key="tab.id" @click="activeTab = tab.id" class="tab-button"
        :class="{ active: activeTab === tab.id }">
        {{ tab.label }}
      </button>
    </div>

    <!-- Autocomplete Tab -->
    <div v-if="activeTab === 'autocomplete'" class="tab-content">
      <div class="card">
        <h2>Maps Autocomplete</h2>
        <div class="form-group">
          <label for="autocomplete-query" class="form-label">Search Query *</label>
          <input type="text" id="autocomplete-query" v-model="autocompleteQuery" class="form-control"
            placeholder="e.g., restaurants near me" :class="{ 'is-invalid': autocompleteError }" />
          <div v-if="autocompleteError" class="invalid-feedback">{{ autocompleteError }}</div>
        </div>
        <button @click="performAutocomplete" class="btn" :disabled="loading || !autocompleteQuery.trim()">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Searching...' : 'Search' }}
        </button>
      </div>
    </div>

    <!-- Simple Search Tab -->
    <div v-if="activeTab === 'simple'" class="tab-content">
      <div class="card">
        <h2>Simple Search</h2>
        <div class="form-group">
          <label for="simple-query" class="form-label">Search Query *</label>
          <input type="text" id="simple-query" v-model="simpleQuery" class="form-control"
            placeholder="e.g., restaurants in Manila" :class="{ 'is-invalid': simpleError }" />
          <div v-if="simpleError" class="invalid-feedback">{{ simpleError }}</div>
        </div>
        <button @click="performSimpleSearch" class="btn" :disabled="loading || !simpleQuery.trim()">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Searching...' : 'Search' }}
        </button>
      </div>
    </div>

    <!-- Advanced Search Tab -->
    <div v-if="activeTab === 'advanced'" class="tab-content">
      <div class="card">
        <h2>Advanced Search</h2>
        <div class="form-group">
          <label for="advanced-query" class="form-label">Search Query *</label>
          <input type="text" id="advanced-query" v-model="advancedQuery" class="form-control"
            placeholder="e.g., restaurants in Manila" :class="{ 'is-invalid': advancedError }" />
          <div v-if="advancedError" class="invalid-feedback">{{ advancedError }}</div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="zoom" class="form-label">Zoom Level *</label>
            <input type="number" id="zoom" v-model="advancedParams.zoom" class="form-control" min="1" max="20"
              placeholder="5" />
          </div>
          <div class="form-group">
            <label for="limit" class="form-label">Limit</label>
            <input type="number" id="limit" v-model="advancedParams.limit" class="form-control" min="1" max="50"
              placeholder="10" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="lat" class="form-label">Latitude</label>
            <input type="number" id="lat" v-model="advancedParams.lat" class="form-control" step="any"
              placeholder="14.5995" />
          </div>
          <div class="form-group">
            <label for="lon" class="form-label">Longitude</label>
            <input type="number" id="lon" v-model="advancedParams.lon" class="form-control" step="any"
              placeholder="120.9842" />
          </div>
        </div>
        <button @click="performAdvancedSearch" class="btn"
          :disabled="loading || !advancedQuery.trim() || !advancedParams.zoom">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Searching...' : 'Search' }}
        </button>
      </div>
    </div>

    <!-- Business Details Tab -->
    <div v-if="activeTab === 'business'" class="tab-content">
      <div class="card">
        <h2>Business Details</h2>
        <div class="form-group">
          <label for="business-id" class="form-label">Business ID *</label>
          <input type="text" id="business-id" v-model="businessId" class="form-control"
            placeholder="e.g., ChIJN1t_tDeuEmsRUsoyG83frY4" :class="{ 'is-invalid': businessError }" />
          <div v-if="businessError" class="invalid-feedback">{{ businessError }}</div>
        </div>
        <button @click="getBusinessDetails" class="btn" :disabled="loading || !businessId.trim()">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Loading...' : 'Get Details' }}
        </button>
      </div>
    </div>

    <!-- Reviews Tab -->
    <div v-if="activeTab === 'reviews'" class="tab-content">
      <div class="card">
        <h2>Business Reviews</h2>
        <div class="form-group">
          <label for="reviews-business-id" class="form-label">Business ID *</label>
          <input type="text" id="reviews-business-id" v-model="reviewsBusinessId" class="form-control"
            placeholder="e.g., ChIJN1t_tDeuEmsRUsoyG83frY4" :class="{ 'is-invalid': reviewsError }" />
          <div v-if="reviewsError" class="invalid-feedback">{{ reviewsError }}</div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="sort" class="form-label">Sort By *</label>
            <select id="sort" v-model="reviewsParams.sort" class="form-control">
              <option :value="1">Most Relevant</option>
              <option :value="2">Newest</option>
              <option :value="3">Highest Rating</option>
              <option :value="4">Lowest Rating</option>
            </select>
          </div>
          <div class="form-group">
            <label for="reviews-limit" class="form-label">Limit</label>
            <input type="number" id="reviews-limit" v-model="reviewsParams.limit" class="form-control" min="1" max="50"
              placeholder="10" />
          </div>
        </div>
        <button @click="getReviews" class="btn" :disabled="loading || !reviewsBusinessId.trim() || !reviewsParams.sort">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Loading...' : 'Get Reviews' }}
        </button>
      </div>
    </div>

    <!-- Single Review Tab -->
    <div v-if="activeTab === 'single-review'" class="tab-content">
      <div class="card">
        <h2>Single Review</h2>
        <div class="form-group">
          <label for="single-review-id" class="form-label">Review ID *</label>
          <input type="text" id="single-review-id" v-model="singleReviewId" class="form-control"
            placeholder="e.g., ChdDSUhNMG9nS0VJQ0FnSUQyS0stQ1lRUR0LEgRVU0ICaHR0cHM6Ly93d3cuZ29vZ2xlLmNvbS9tYXBzL3BsYWNlL1RoZStGcmVuY2grTGF1bmRyeS9AZzEvMHg4MDhmN2U4YjhiOGI4YjhiOjB4MTIzNDU2Nzg5MGFiY2RlZi9yZXZpZXdzLzE2NDE5MjM0NTY3ODkw"
            :class="{ 'is-invalid': singleReviewError }" />
          <div v-if="singleReviewError" class="invalid-feedback">{{ singleReviewError }}</div>
        </div>
        <div class="form-group">
          <label for="single-business-id" class="form-label">Business ID *</label>
          <input type="text" id="single-business-id" v-model="singleBusinessId" class="form-control"
            placeholder="e.g., ChIJN1t_tDeuEmsRUsoyG83frY4" :class="{ 'is-invalid': singleReviewError }" />
          <div v-if="singleReviewError" class="invalid-feedback">{{ singleReviewError }}</div>
        </div>
        <button @click="getSingleReview" class="btn"
          :disabled="loading || !singleReviewId.trim() || !singleBusinessId.trim()">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Loading...' : 'Get Single Review' }}
        </button>
      </div>
    </div>

    <div v-if="error" class="alert alert-danger">
      <strong>Error:</strong> {{ error }}
    </div>

    <div v-if="results" class="results-section">
      <div class="card">
        <h2>Results</h2>

        <div v-if="activeTab === 'autocomplete' && results.results?.suggestions" class="suggestions-list">
          <div v-for="(suggestion, index) in results.results.suggestions" :key="index" class="suggestion-item">
            <h4>{{ suggestion.main_text }}</h4>
            <p>{{ suggestion.type }} - {{ suggestion.country }}</p>
            <small>Place ID: {{ suggestion.place_id }}</small>
          </div>
        </div>

        <div v-else-if="(activeTab === 'simple' || activeTab === 'advanced') && results.results?.items"
          class="places-list">
          <div v-for="(place, index) in results.results.items" :key="index" class="place-item">
            <h4>{{ place.name }}</h4>
            <p><strong>Address:</strong> {{ place.full_address }}</p>
            <p v-if="place.rating"><strong>Rating:</strong> {{ place.rating }}/5 ({{ place.review_count }} reviews)</p>
            <p v-if="place.website"><strong>Website:</strong> <a :href="place.website" target="_blank">{{ place.website
                }}</a></p>
            <p v-if="place.phone_numbers?.length"><strong>Phone:</strong> {{ place.phone_numbers.join(', ') }}</p>
            <div v-if="place.photos_sample?.length" class="photos">
              <h5>Photos:</h5>
              <div class="photo-grid">
                <img v-for="(photo, photoIndex) in place.photos_sample.slice(0, 3)" :key="photoIndex"
                  :src="photo.photo_url" :alt="place.name" class="photo-thumbnail" />
              </div>
            </div>
          </div>
        </div>

        <div v-else-if="activeTab === 'business' && results.results" class="business-details">
          <h3>{{ results.results.name }}</h3>
          <p><strong>Address:</strong> {{ results.results.full_address }}</p>
          <p v-if="results.results.rating"><strong>Rating:</strong> {{ results.results.rating }}/5 ({{
            results.results.review_count }} reviews)</p>
          <p v-if="results.results.website"><strong>Website:</strong> <a :href="results.results.website"
              target="_blank">{{ results.results.website }}</a></p>
          <p v-if="results.results.phone_numbers?.length"><strong>Phone:</strong> {{
            results.results.phone_numbers.join(', ') }}</p>
          <p v-if="results.results.description"><strong>Description:</strong> {{ results.results.description }}</p>
        </div>

        <div v-else-if="activeTab === 'reviews' && results.results?.reviews" class="reviews-list">
          <div v-for="(review, index) in results.results.reviews" :key="index" class="review-item">
            <div class="review-header">
              <h5>{{ review.reviewer_name }}</h5>
              <div class="review-rating">
                <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= review.rating }">★</span>
              </div>
            </div>
            <p class="review-text">{{ review.review_text }}</p>
            <small class="review-date">{{ review.review_date }}</small>
          </div>
        </div>

        <div v-else-if="activeTab === 'single-review' && results.results" class="single-review">
          <div class="review-item">
            <div class="review-header">
              <h5>{{ results.results.reviewer_name }}</h5>
              <div class="review-rating">
                <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= results.results.rating }">★</span>
              </div>
            </div>
            <p class="review-text">{{ results.results.review_text }}</p>
            <small class="review-date">{{ results.results.review_date }}</small>
            <div v-if="results.results.response" class="review-response">
              <h6>Business Response:</h6>
              <p>{{ results.results.response.response_text }}</p>
              <small>By {{ results.results.response.responder_name }} on {{ results.results.response.response_date
                }}</small>
            </div>
          </div>
        </div>

        <div v-else class="no-results">
          <p>No results found.</p>
        </div>
      </div>

      <div class="card">
        <h2>Raw Response</h2>
        <div class="json-display">{{ JSON.stringify(results, null, 2) }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import scrappaService from '../services/scrappaService'

export default {
  name: 'GoogleMaps',
  data() {
    return {
      activeTab: 'autocomplete',
      tabs: [
        { id: 'autocomplete', label: 'Autocomplete' },
        { id: 'simple', label: 'Simple Search' },
        { id: 'advanced', label: 'Advanced Search' },
        { id: 'business', label: 'Business Details' },
        { id: 'reviews', label: 'Reviews' },
        { id: 'single-review', label: 'Single Review' }
      ],
      // Autocomplete
      autocompleteQuery: 'restaurants near me',
      autocompleteError: '',
      // Simple Search
      simpleQuery: 'restaurants in Manila',
      simpleError: '',
      // Advanced Search
      advancedQuery: 'restaurants in Manila',
      advancedParams: {
        zoom: 5,
        lat: 14.5995,
        lon: 120.9842,
        limit: 10
      },
      advancedError: '',
      // Business Details
      businessId: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
      businessError: '',
      // Reviews
      reviewsBusinessId: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
      reviewsParams: {
        sort: 1,
        limit: 10
      },
      reviewsError: '',
      // Single Review
      singleReviewId: 'ChdDSUhNMG9nS0VJQ0FnSUQyS0stQ1lRUR0LEgRVU0ICaHR0cHM6Ly93d3cuZ29vZ2xlLmNvbS9tYXBzL3BsYWNlL1RoZStGcmVuY2grTGF1bmRyeS9AZzEvMHg4MDhmN2U4YjhiOGI4YjhiOjB4MTIzNDU2Nzg5MGFiY2RlZi9yZXZpZXdzLzE2NDE5MjM0NTY3ODkw',
      singleBusinessId: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
      singleReviewError: '',
      // Common
      loading: false,
      error: null,
      results: null
    }
  },
  methods: {
    async performAutocomplete() {
      this.loading = true
      this.error = null
      this.results = null
      this.autocompleteError = ''

      try {
        if (!this.autocompleteQuery.trim()) {
          this.autocompleteError = 'Search query is required'
          return
        }

        const response = await scrappaService.mapsAutocomplete(this.autocompleteQuery)

        if (response.success) {
          this.results = response.data
        } else {
          this.error = response.error
        }

      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },

    async performSimpleSearch() {
      this.loading = true
      this.error = null
      this.results = null
      this.simpleError = ''

      try {
        if (!this.simpleQuery.trim()) {
          this.simpleError = 'Search query is required'
          return
        }

        const response = await scrappaService.mapsSimpleSearch(this.simpleQuery)

        if (response.success) {
          this.results = response.data
        } else {
          this.error = response.error
        }

      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },

    async performAdvancedSearch() {
      this.loading = true
      this.error = null
      this.results = null
      this.advancedError = ''

      try {
        if (!this.advancedQuery.trim()) {
          this.advancedError = 'Search query is required'
          return
        }
        if (!this.advancedParams.zoom) {
          this.advancedError = 'Zoom level is required'
          return
        }

        const response = await scrappaService.mapsAdvancedSearch(this.advancedQuery, this.advancedParams)

        if (response.success) {
          this.results = response.data
        } else {
          this.error = response.error
        }

      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },

    async getBusinessDetails() {
      this.loading = true
      this.error = null
      this.results = null
      this.businessError = ''

      try {
        if (!this.businessId.trim()) {
          this.businessError = 'Business ID is required'
          return
        }

        const response = await scrappaService.mapsBusinessDetails(this.businessId)

        if (response.success) {
          this.results = response.data
        } else {
          this.error = response.error
        }

      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },

    async getReviews() {
      this.loading = true
      this.error = null
      this.results = null
      this.reviewsError = ''

      try {
        if (!this.reviewsBusinessId.trim()) {
          this.reviewsError = 'Business ID is required'
          return
        }
        if (!this.reviewsParams.sort) {
          this.reviewsError = 'Sort option is required'
          return
        }

        // Convert sort to number to fix type mismatch
        const params = {
          ...this.reviewsParams,
          sort: parseInt(this.reviewsParams.sort, 10)
        }
        const response = await scrappaService.mapsReviews(this.reviewsBusinessId, params)

        if (response.success) {
          this.results = response.data
        } else {
          this.error = response.error
        }

      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },

    async getSingleReview() {
      this.loading = true
      this.error = null
      this.results = null
      this.singleReviewError = ''

      try {
        if (!this.singleReviewId.trim()) {
          this.singleReviewError = 'Review ID is required'
          return
        }
        if (!this.singleBusinessId.trim()) {
          this.singleReviewError = 'Business ID is required'
          return
        }

        const response = await scrappaService.mapsSingleReview(this.singleReviewId, this.singleBusinessId)

        if (response.success) {
          this.results = response.data
        } else {
          this.error = response.error
        }

      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.google-maps {
  max-width: 1000px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 2rem;
}

.page-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: #2c3e50;
}

.page-header p {
  color: #6c757d;
  font-size: 1.1rem;
}

.tabs {
  display: flex;
  border-bottom: 2px solid #e9ecef;
  margin-bottom: 2rem;
}

.tab-button {
  background: none;
  border: none;
  padding: 1rem 2rem;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  color: #6c757d;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
}

.tab-button:hover {
  color: #495057;
  background: #f8f9fa;
}

.tab-button.active {
  color: #007bff;
  border-bottom-color: #007bff;
}

.tab-content {
  margin-bottom: 2rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.results-section {
  margin-top: 2rem;
}

.suggestions-list,
.places-list,
.reviews-list {
  margin-bottom: 2rem;
}

.suggestion-item,
.place-item,
.review-item {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 0.375rem;
  padding: 1rem;
  margin-bottom: 1rem;
}

.suggestion-item h4,
.place-item h4,
.review-item h5 {
  margin-bottom: 0.5rem;
  color: #2c3e50;
}

.business-details {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 0.375rem;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.business-details h3 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.business-details p {
  margin-bottom: 0.5rem;
}

.photos {
  margin-top: 1rem;
}

.photo-grid {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.photo-thumbnail {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 0.25rem;
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.review-rating {
  display: flex;
}

.star {
  color: #ddd;
  font-size: 1.2rem;
}

.star.filled {
  color: #ffc107;
}

.review-text {
  margin-bottom: 0.5rem;
  line-height: 1.5;
}

.review-date {
  color: #6c757d;
}

.single-review {
  margin-bottom: 2rem;
}

.review-response {
  margin-top: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-left: 3px solid #007bff;
  border-radius: 0.25rem;
}

.review-response h6 {
  margin-bottom: 0.5rem;
  color: #495057;
  font-weight: 600;
}

.review-response p {
  margin-bottom: 0.5rem;
  font-style: italic;
}

.review-response small {
  color: #6c757d;
  font-size: 0.8rem;
}

.no-results {
  text-align: center;
  padding: 2rem;
  color: #6c757d;
}

@media (max-width: 768px) {
  .tabs {
    flex-wrap: wrap;
  }

  .tab-button {
    padding: 0.75rem 1rem;
    font-size: 0.9rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .photo-grid {
    flex-wrap: wrap;
  }
}
</style>
