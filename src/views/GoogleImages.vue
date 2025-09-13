<template>
  <div class="google-images">
    <div class="page-header">
      <h1>🖼️ Google Images API</h1>
      <p>Search for images using Google Images with pagination support</p>
    </div>

    <div class="search-form">
      <div class="card">
        <h2>Image Search Parameters</h2>
        
        <div class="form-group">
          <label for="query" class="form-label">Search Query *</label>
          <input
            type="text"
            id="query"
            v-model="searchQuery"
            class="form-control"
            placeholder="Enter your image search query"
            :class="{ 'is-invalid': queryError }"
          />
          <div v-if="queryError" class="invalid-feedback">{{ queryError }}</div>
        </div>

        <div class="form-group">
          <label for="page" class="form-label">Page Number</label>
          <input
            type="number"
            id="page"
            v-model="searchParams.page"
            class="form-control"
            min="1"
            placeholder="1"
          />
          <small class="form-text text-muted">Each page contains 20 images</small>
        </div>

        <button @click="performSearch" class="btn" :disabled="loading || !searchQuery.trim()">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Searching...' : 'Search Images' }}
        </button>
      </div>
    </div>

    <div v-if="error" class="alert alert-danger">
      <strong>Error:</strong> {{ error }}
    </div>

    <div v-if="results" class="results-section">
      <div class="card">
        <h2>Image Search Results</h2>
        
        <div class="results-info">
          <p><strong>Query:</strong> {{ results.parameters.q }}</p>
          <p><strong>Page:</strong> {{ results.parameters.page || 1 }}</p>
          <p><strong>Images Found:</strong> {{ results.results?.length || 0 }}</p>
        </div>

        <div v-if="results.results && results.results.length > 0" class="image-grid">
          <div v-for="(image, index) in results.results" :key="index" class="image-item">
            <div class="image-container">
              <img 
                :src="image.thumbnail" 
                :alt="image.title"
                @click="openImageModal(image)"
                class="image-thumbnail"
                loading="lazy"
              />
              <div class="image-overlay">
                <button @click="openImageModal(image)" class="btn btn-sm">View Full Size</button>
              </div>
            </div>
            <div class="image-info">
              <h4 class="image-title">{{ image.title }}</h4>
              <p class="image-source">{{ image.source }}</p>
              <div class="image-meta">
                <span class="image-position">#{{ image.position }}</span>
                <span v-if="image.is_product" class="product-badge">Product</span>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="no-results">
          <p>No images found for your search query.</p>
        </div>

        <div v-if="results.results && results.results.length > 0" class="pagination-controls">
          <button 
            @click="loadPreviousPage" 
            class="btn btn-secondary"
            :disabled="!searchParams.page || searchParams.page <= 1"
          >
            ← Previous Page
          </button>
          <span class="page-info">Page {{ searchParams.page || 1 }}</span>
          <button 
            @click="loadNextPage" 
            class="btn btn-secondary"
          >
            Next Page →
          </button>
        </div>
      </div>

      <div class="card">
        <h2>Raw Response</h2>
        <div class="json-display">{{ JSON.stringify(results, null, 2) }}</div>
      </div>
    </div>

    <!-- Image Modal -->
    <div v-if="selectedImage" class="image-modal" @click="closeImageModal">
      <div class="modal-content" @click.stop>
        <button @click="closeImageModal" class="modal-close">&times;</button>
        <img :src="selectedImage.original" :alt="selectedImage.title" class="modal-image" />
        <div class="modal-info">
          <h3>{{ selectedImage.title }}</h3>
          <p><strong>Source:</strong> {{ selectedImage.source }}</p>
          <p><strong>Dimensions:</strong> {{ selectedImage.original_width }} × {{ selectedImage.original_height }}</p>
          <a :href="selectedImage.link" target="_blank" rel="noopener noreferrer" class="btn">
            View Source
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import scrappaService from '../services/scrappaService'

export default {
  name: 'GoogleImages',
  data() {
    return {
      searchQuery: 'cute dogs',
      searchParams: {
        page: 1
      },
      loading: false,
      error: null,
      results: null,
      queryError: '',
      selectedImage: null
    }
  },
  methods: {
    async performSearch() {
      this.loading = true
      this.error = null
      this.results = null
      this.queryError = ''

      try {
        if (!this.searchQuery.trim()) {
          this.queryError = 'Search query is required'
          return
        }

        const response = await scrappaService.googleImages(this.searchQuery, this.searchParams)
        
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

    async loadNextPage() {
      this.searchParams.page = (this.searchParams.page || 1) + 1
      await this.performSearch()
    },

    async loadPreviousPage() {
      if (this.searchParams.page > 1) {
        this.searchParams.page = this.searchParams.page - 1
        await this.performSearch()
      }
    },

    openImageModal(image) {
      this.selectedImage = image
    },

    closeImageModal() {
      this.selectedImage = null
    }
  }
}
</script>

<style scoped>
.google-images {
  max-width: 1200px;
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

.search-form {
  margin-bottom: 2rem;
}

.results-section {
  margin-top: 2rem;
}

.results-info {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 0.375rem;
  margin-bottom: 1.5rem;
}

.results-info p {
  margin-bottom: 0.5rem;
}

.results-info p:last-child {
  margin-bottom: 0;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.image-item {
  background: white;
  border-radius: 0.5rem;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.image-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.image-container {
  position: relative;
  overflow: hidden;
}

.image-thumbnail {
  width: 100%;
  height: 200px;
  object-fit: cover;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.image-thumbnail:hover {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.image-container:hover .image-overlay {
  opacity: 1;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.image-info {
  padding: 1rem;
}

.image-title {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.image-source {
  color: #6c757d;
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
}

.image-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  color: #6c757d;
}

.product-badge {
  background: #28a745;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
}

.pagination-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
}

.page-info {
  font-weight: 500;
  color: #495057;
}

.no-results {
  text-align: center;
  padding: 3rem;
  color: #6c757d;
}

/* Image Modal */
.image-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 2rem;
}

.modal-content {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  background: white;
  border-radius: 0.5rem;
  overflow: hidden;
}

.modal-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  font-size: 1.5rem;
  cursor: pointer;
  z-index: 1001;
}

.modal-image {
  width: 100%;
  height: auto;
  max-height: 70vh;
  object-fit: contain;
}

.modal-info {
  padding: 1.5rem;
}

.modal-info h3 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.modal-info p {
  margin-bottom: 0.5rem;
  color: #6c757d;
}

@media (max-width: 768px) {
  .image-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1rem;
  }
  
  .pagination-controls {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .image-modal {
    padding: 1rem;
  }
}
</style>
