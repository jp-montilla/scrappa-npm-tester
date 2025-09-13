<template>
  <div class="google-search">
    <div class="page-header">
      <h1>🔍 Google Search API</h1>
      <p>Test the Google Search endpoint with custom queries and parameters</p>
    </div>

    <div class="search-form">
      <div class="card">
        <h2>Search Parameters</h2>

        <div class="form-group">
          <label for="query" class="form-label">Search Query *</label>
          <input type="text" id="query" v-model="searchQuery" class="form-control" placeholder="Enter your search query"
            :class="{ 'is-invalid': queryError }" />
          <div v-if="queryError" class="invalid-feedback">{{ queryError }}</div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="language" class="form-label">Language</label>
            <select id="language" v-model="searchParams.language" class="form-control">
              <option value="">Auto-detect</option>
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="it">Italian</option>
              <option value="pt">Portuguese</option>
              <option value="ru">Russian</option>
              <option value="ja">Japanese</option>
              <option value="ko">Korean</option>
              <option value="zh">Chinese</option>
            </select>
          </div>

          <div class="form-group">
            <label for="amount" class="form-label">Number of Results</label>
            <select id="amount" v-model="searchParams.amount" class="form-control">
              <option value="10">10 results</option>
              <option value="20">20 results</option>
              <option value="30">30 results</option>
              <option value="50">50 results</option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="page" class="form-label">Page</label>
            <input type="number" id="page" v-model="searchParams.page" class="form-control" min="1" placeholder="1" />
          </div>

          <div class="form-group">
            <label for="as_qdr" class="form-label">Time Range</label>
            <select id="as_qdr" v-model="searchParams.as_qdr" class="form-control">
              <option value="">Any time</option>
              <option value="h1">Past hour</option>
              <option value="h4">Past 4 hours</option>
              <option value="d">Past day</option>
              <option value="w">Past week</option>
              <option value="m">Past month</option>
              <option value="y">Past year</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label for="type" class="form-label">Search Type</label>
          <select id="type" v-model="searchParams.type" class="form-control">
            <option value="">Web search</option>
            <option value="nws">News</option>
            <option value="isch">Images</option>
            <option value="vid">Videos</option>
          </select>
        </div>

        <button @click="performSearch" class="btn" :disabled="loading || !searchQuery.trim()">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Searching...' : 'Search' }}
        </button>
      </div>
    </div>

    <div v-if="error" class="alert alert-danger">
      <strong>Error:</strong> {{ error }}
    </div>

    <div v-if="results" class="results-section">
      <div class="card">
        <h2>Search Results</h2>

        <div class="results-info">
          <p><strong>Query:</strong> {{ results.parameters.query }}</p>
          <p><strong>Total Results:</strong> {{ results.results.total_results || 'N/A' }}</p>
          <p><strong>Results Found:</strong> {{ results.results.data?.length || 0 }}</p>
        </div>

        <div v-if="results.results.data && results.results.data.length > 0" class="results-list">
          <div v-for="(result, index) in results.results.data" :key="index" class="result-item">
            <h3 class="result-title">
              <a :href="result.url" target="_blank" rel="noopener noreferrer">
                {{ result.title }}
              </a>
            </h3>
            <p class="result-snippet">{{ result.description }}</p>
            <div class="result-meta">
              <span class="result-url">{{ result.domain }}</span>
              <span class="result-position">Position: {{ result.position }}</span>
            </div>

            <div v-if="result.sitelinks && result.sitelinks.length > 0" class="sitelinks">
              <h4>Sitelinks:</h4>
              <ul>
                <li v-for="(sitelink, sitelinkIndex) in result.sitelinks" :key="sitelinkIndex">
                  <a :href="sitelink.url" target="_blank" rel="noopener noreferrer">
                    {{ sitelink.title }}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div v-else class="no-results">
          <p>No results found for your search query.</p>
        </div>

        <div v-if="results.results.people_also_search_for && results.results.people_also_search_for.length > 0"
          class="related-searches">
          <h3>People Also Search For:</h3>
          <div class="related-tags">
            <span v-for="(related, index) in results.results.people_also_search_for" :key="index" class="related-tag">
              {{ related }}
            </span>
          </div>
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
  name: 'GoogleSearch',
  data() {
    return {
      searchQuery: 'Nice dog',
      searchParams: {
        language: '',
        amount: 10,
        page: 1,
        as_qdr: '',
        type: ''
      },
      loading: false,
      error: null,
      results: null,
      queryError: ''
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

        // Clean up parameters - remove empty values
        const cleanParams = Object.fromEntries(
          Object.entries(this.searchParams).filter(([_, value]) => value !== '' && value !== null)
        )

        // Debug: Log the parameters being sent
        console.log('🔍 Google Search Debug:')
        console.log('  - searchQuery:', this.searchQuery)
        console.log('  - searchParams:', this.searchParams)
        console.log('  - cleanParams:', cleanParams)

        const response = await scrappaService.googleSearch(this.searchQuery, cleanParams)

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
.google-search {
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

.search-form {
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

.results-list {
  margin-bottom: 2rem;
}

.result-item {
  border-bottom: 1px solid #e9ecef;
  padding-bottom: 1rem;
  margin-bottom: 1rem;
}

.result-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.result-title a {
  color: #1a0dab;
  text-decoration: none;
}

.result-title a:hover {
  text-decoration: underline;
}

.result-snippet {
  color: #545454;
  margin: 0.5rem 0;
}

.result-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.875rem;
  color: #6c757d;
}

.result-url {
  color: #006621;
}

.sitelinks {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e9ecef;
}

.sitelinks h4 {
  font-size: 1rem;
  margin-bottom: 0.5rem;
  color: #495057;
}

.sitelinks ul {
  list-style: none;
  padding: 0;
}

.sitelinks li {
  margin-bottom: 0.25rem;
}

.sitelinks a {
  color: #1a0dab;
  text-decoration: none;
  font-size: 0.875rem;
}

.sitelinks a:hover {
  text-decoration: underline;
}

.related-searches {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e9ecef;
}

.related-searches h3 {
  margin-bottom: 1rem;
  color: #495057;
}

.related-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.related-tag {
  background: #e9ecef;
  color: #495057;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.875rem;
}

.no-results {
  text-align: center;
  padding: 2rem;
  color: #6c757d;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }

  .result-meta {
    flex-direction: column;
    gap: 0.25rem;
  }
}
</style>
