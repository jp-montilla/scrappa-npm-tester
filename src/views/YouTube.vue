<template>
  <div class="youtube">
    <div class="page-header">
      <h1>📺 YouTube API</h1>
      <p>Get detailed information about YouTube videos from their URLs</p>
    </div>

    <div class="video-form">
      <div class="card">
        <h2>Video Information</h2>
        
        <div class="form-group">
          <label for="video-url" class="form-label">YouTube URL *</label>
          <input
            type="url"
            id="video-url"
            v-model="videoUrl"
            class="form-control"
            placeholder="https://youtu.be/sUtRcpma8iU or https://www.youtube.com/watch?v=sUtRcpma8iU"
            :class="{ 'is-invalid': urlError }"
          />
          <div v-if="urlError" class="invalid-feedback">{{ urlError }}</div>
          <small class="form-text text-muted">
            Supports both youtu.be and youtube.com URLs
          </small>
        </div>

        <button @click="getVideoInfo" class="btn" :disabled="loading || !videoUrl.trim()">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Loading...' : 'Get Video Info' }}
        </button>
      </div>
    </div>

    <div v-if="error" class="alert alert-danger">
      <strong>Error:</strong> {{ error }}
    </div>

    <div v-if="results" class="results-section">
      <div class="card">
        <h2>Video Information</h2>
        
        <div class="video-details">
          <div class="video-header">
            <div class="video-thumbnail">
              <img :src="results.results.thumbnail_url" :alt="results.results.title" class="thumbnail-image" />
            </div>
            <div class="video-info">
              <h3 class="video-title">{{ results.results.title }}</h3>
              <div class="video-meta">
                <span class="channel-name">{{ results.results.channel_title }}</span>
                <span class="video-duration">{{ results.results.duration }}</span>
              </div>
              <div class="video-stats">
                <span class="view-count">{{ formatNumber(results.results.view_count) }} views</span>
                <span v-if="results.results.like_count" class="like-count">{{ formatNumber(results.results.like_count) }} likes</span>
                <span class="publish-date">{{ formatDate(results.results.published_at) }}</span>
              </div>
            </div>
          </div>

          <div class="video-description">
            <h4>Description</h4>
            <p class="description-text">{{ results.results.description }}</p>
          </div>

          <div class="video-details-grid">
            <div class="detail-item">
              <strong>Video ID:</strong> {{ results.results.video_id }}
            </div>
            <div class="detail-item">
              <strong>Channel ID:</strong> {{ results.results.channel_id }}
            </div>
            <div class="detail-item">
              <strong>Duration:</strong> {{ results.results.duration }} ({{ results.results.length_seconds }} seconds)
            </div>
            <div class="detail-item">
              <strong>Category:</strong> {{ results.results.category || 'N/A' }}
            </div>
            <div class="detail-item">
              <strong>Language:</strong> {{ results.results.language || 'N/A' }}
            </div>
            <div class="detail-item">
              <strong>Family Safe:</strong> {{ results.results.is_family_safe ? 'Yes' : 'No' }}
            </div>
            <div class="detail-item">
              <strong>Live Content:</strong> {{ results.results.is_live ? 'Yes' : 'No' }}
            </div>
            <div class="detail-item">
              <strong>Private:</strong> {{ results.results.is_private ? 'Yes' : 'No' }}
            </div>
          </div>

          <div v-if="results.results.tags && results.results.tags.length > 0" class="video-tags">
            <h4>Tags</h4>
            <div class="tags-list">
              <span v-for="(tag, index) in results.results.tags" :key="index" class="tag">
                {{ tag }}
              </span>
            </div>
          </div>

          <div class="video-actions">
            <a :href="results.results.video_url" target="_blank" rel="noopener noreferrer" class="btn">
              Watch on YouTube
            </a>
            <a :href="results.results.embed_url" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
              Embed Code
            </a>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>Raw Response</h2>
        <div class="json-display">{{ JSON.stringify(results, null, 2) }}</div>
      </div>
    </div>

    <div class="examples-section">
      <div class="card">
        <h2>Example URLs</h2>
        <p>Click on any example to quickly test the YouTube API:</p>
        
        <div class="examples-list">
          <div v-for="(example, index) in examples" :key="index" class="example-item" @click="loadExample(example)">
            <div class="example-url">{{ example.url }}</div>
            <div class="example-description">{{ example.description }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import scrappaService from '../services/scrappaService'

export default {
  name: 'YouTube',
  data() {
    return {
      videoUrl: 'https://youtu.be/sUtRcpma8iU',
      loading: false,
      error: null,
      results: null,
      urlError: '',
      examples: [
        {
          url: 'https://youtu.be/sUtRcpma8iU',
          description: 'Laravel Boost Tutorial'
        },
        {
          url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
          description: 'Rick Astley - Never Gonna Give You Up'
        },
        {
          url: 'https://youtu.be/9bZkp7q19f0',
          description: 'PSY - GANGNAM STYLE'
        }
      ]
    }
  },
  methods: {
    async getVideoInfo() {
      this.loading = true
      this.error = null
      this.results = null
      this.urlError = ''

      try {
        if (!this.videoUrl.trim()) {
          this.urlError = 'YouTube URL is required'
          return
        }

        // Basic URL validation
        const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/
        if (!youtubeRegex.test(this.videoUrl)) {
          this.urlError = 'Please enter a valid YouTube URL'
          return
        }

        const response = await scrappaService.youtubeVideo(this.videoUrl)
        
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

    loadExample(example) {
      this.videoUrl = example.url
      this.getVideoInfo()
    },

    formatNumber(num) {
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M'
      } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K'
      }
      return num.toString()
    },

    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }
  }
}
</script>

<style scoped>
.youtube {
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

.video-form {
  margin-bottom: 2rem;
}

.results-section {
  margin-top: 2rem;
}

.video-details {
  margin-bottom: 2rem;
}

.video-header {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.video-thumbnail {
  width: 200px;
  height: 112px;
  border-radius: 0.5rem;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.thumbnail-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.video-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  line-height: 1.3;
}

.video-meta {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  color: #6c757d;
}

.channel-name {
  font-weight: 500;
  color: #007bff;
}

.video-stats {
  display: flex;
  gap: 1rem;
  font-size: 0.875rem;
  color: #6c757d;
}

.video-description {
  margin-bottom: 2rem;
}

.video-description h4 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.description-text {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 0.375rem;
  padding: 1rem;
  line-height: 1.6;
  white-space: pre-wrap;
  word-wrap: break-word;
  max-height: 200px;
  overflow-y: auto;
}

.video-details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.detail-item {
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 0.375rem;
  border-left: 3px solid #007bff;
}

.detail-item strong {
  color: #495057;
}

.video-tags {
  margin-bottom: 2rem;
}

.video-tags h4 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background: #e9ecef;
  color: #495057;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.875rem;
}

.video-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.examples-section {
  margin-top: 3rem;
}

.examples-list {
  margin-top: 1rem;
}

.example-item {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 0.375rem;
  padding: 1rem;
  margin-bottom: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.example-item:hover {
  background: #e9ecef;
  border-color: #007bff;
  transform: translateY(-1px);
}

.example-url {
  font-weight: 500;
  color: #007bff;
  margin-bottom: 0.25rem;
  word-break: break-all;
}

.example-description {
  font-size: 0.875rem;
  color: #6c757d;
}

@media (max-width: 768px) {
  .video-header {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .video-thumbnail {
    width: 100%;
    height: auto;
    max-width: 300px;
    margin: 0 auto;
  }
  
  .video-meta, .video-stats {
    flex-direction: column;
    gap: 0.25rem;
  }
  
  .video-details-grid {
    grid-template-columns: 1fr;
  }
  
  .video-actions {
    flex-direction: column;
  }
}
</style>
