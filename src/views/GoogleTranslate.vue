<template>
  <div class="google-translate">
    <div class="page-header">
      <h1>🌐 Google Translate API</h1>
      <p>Translate text between different languages using Google Translate</p>
    </div>

    <div class="translate-form">
      <div class="card">
        <h2>Translation Parameters</h2>
        
        <div class="form-group">
          <label for="text" class="form-label">Text to Translate *</label>
          <textarea
            id="text"
            v-model="translateText"
            class="form-control"
            rows="4"
            placeholder="Enter the text you want to translate"
            :class="{ 'is-invalid': textError }"
          ></textarea>
          <div v-if="textError" class="invalid-feedback">{{ textError }}</div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="source" class="form-label">Source Language *</label>
            <select id="source" v-model="sourceLanguage" class="form-control" :class="{ 'is-invalid': sourceError }">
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
              <option value="ar">Arabic</option>
              <option value="hi">Hindi</option>
              <option value="th">Thai</option>
              <option value="vi">Vietnamese</option>
              <option value="tl">Filipino</option>
            </select>
            <div v-if="sourceError" class="invalid-feedback">{{ sourceError }}</div>
          </div>

          <div class="form-group">
            <label for="target" class="form-label">Target Language *</label>
            <select id="target" v-model="targetLanguage" class="form-control" :class="{ 'is-invalid': targetError }">
              <option value="">Select target language</option>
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
              <option value="ar">Arabic</option>
              <option value="hi">Hindi</option>
              <option value="th">Thai</option>
              <option value="vi">Vietnamese</option>
              <option value="tl">Filipino</option>
            </select>
            <div v-if="targetError" class="invalid-feedback">{{ targetError }}</div>
          </div>
        </div>

        <button @click="performTranslation" class="btn" :disabled="loading || !translateText.trim() || !targetLanguage">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Translating...' : 'Translate' }}
        </button>
      </div>
    </div>

    <div v-if="error" class="alert alert-danger">
      <strong>Error:</strong> {{ error }}
    </div>

    <div v-if="results" class="results-section">
      <div class="card">
        <h2>Translation Result</h2>
        
        <div class="translation-container">
          <div class="translation-input">
            <h3>Original Text</h3>
            <div class="text-display">
              {{ results.parameters.text }}
            </div>
            <div class="language-info">
              <strong>Source Language:</strong> {{ getLanguageName(results.parameters.source) || 'Auto-detected' }}
            </div>
          </div>

          <div class="translation-arrow">→</div>

          <div class="translation-output">
            <h3>Translated Text</h3>
            <div class="text-display translated">
              {{ results.results.translated_text }}
            </div>
            <div class="language-info">
              <strong>Target Language:</strong> {{ getLanguageName(results.parameters.target) }}
            </div>
          </div>
        </div>

        <div v-if="results.results.confidence" class="confidence-info">
          <strong>Confidence:</strong> {{ (results.results.confidence * 100).toFixed(1) }}%
        </div>
      </div>

      <div class="card">
        <h2>Raw Response</h2>
        <div class="json-display">{{ JSON.stringify(results, null, 2) }}</div>
      </div>
    </div>

    <div class="examples-section">
      <div class="card">
        <h2>Quick Examples</h2>
        <p>Click on any example to quickly test the translation:</p>
        
        <div class="examples-grid">
          <div v-for="(example, index) in examples" :key="index" class="example-item" @click="loadExample(example)">
            <div class="example-text">{{ example.text }}</div>
            <div class="example-languages">{{ getLanguageName(example.source) }} → {{ getLanguageName(example.target) }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import scrappaService from '../services/scrappaService'

export default {
  name: 'GoogleTranslate',
  data() {
    return {
      translateText: 'Good Morning',
      sourceLanguage: 'en',
      targetLanguage: 'tl',
      loading: false,
      error: null,
      results: null,
      textError: '',
      sourceError: '',
      targetError: '',
      examples: [
        { text: 'Hello, how are you?', source: 'en', target: 'es' },
        { text: 'Bonjour, comment allez-vous?', source: 'fr', target: 'en' },
        { text: 'Good Morning', source: 'en', target: 'tl' },
        { text: 'こんにちは', source: 'ja', target: 'en' },
        { text: 'Hola, ¿cómo estás?', source: 'es', target: 'fr' },
        { text: 'Thank you very much', source: 'en', target: 'de' }
      ],
      languageNames: {
        'en': 'English',
        'es': 'Spanish',
        'fr': 'French',
        'de': 'German',
        'it': 'Italian',
        'pt': 'Portuguese',
        'ru': 'Russian',
        'ja': 'Japanese',
        'ko': 'Korean',
        'zh': 'Chinese',
        'ar': 'Arabic',
        'hi': 'Hindi',
        'th': 'Thai',
        'vi': 'Vietnamese',
        'tl': 'Filipino'
      }
    }
  },
  methods: {
    async performTranslation() {
      this.loading = true
      this.error = null
      this.results = null
      this.textError = ''
      this.sourceError = ''
      this.targetError = ''

      try {
        if (!this.translateText.trim()) {
          this.textError = 'Text to translate is required'
          return
        }
        if (!this.targetLanguage) {
          this.targetError = 'Target language is required'
          return
        }

        const response = await scrappaService.googleTranslate(
          this.translateText,
          this.sourceLanguage || 'auto',
          this.targetLanguage
        )
        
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
      this.translateText = example.text
      this.sourceLanguage = example.source
      this.targetLanguage = example.target
      this.performTranslation()
    },

    getLanguageName(code) {
      return this.languageNames[code] || code
    }
  }
}
</script>

<style scoped>
.google-translate {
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

.translate-form {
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

.translation-container {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 2rem;
  align-items: start;
  margin-bottom: 2rem;
}

.translation-input, .translation-output {
  background: #f8f9fa;
  border-radius: 0.5rem;
  padding: 1.5rem;
}

.translation-arrow {
  font-size: 2rem;
  color: #007bff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2rem;
}

.translation-input h3, .translation-output h3 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.text-display {
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 0.375rem;
  padding: 1rem;
  min-height: 100px;
  font-size: 1.1rem;
  line-height: 1.6;
  white-space: pre-wrap;
  word-wrap: break-word;
}

.text-display.translated {
  background: #e8f5e8;
  border-color: #28a745;
}

.language-info {
  margin-top: 1rem;
  font-size: 0.9rem;
  color: #6c757d;
}

.confidence-info {
  background: #d1ecf1;
  border: 1px solid #bee5eb;
  border-radius: 0.375rem;
  padding: 1rem;
  color: #0c5460;
  text-align: center;
}

.examples-section {
  margin-top: 3rem;
}

.examples-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.example-item {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 0.375rem;
  padding: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.example-item:hover {
  background: #e9ecef;
  border-color: #007bff;
  transform: translateY(-1px);
}

.example-text {
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: #2c3e50;
}

.example-languages {
  font-size: 0.875rem;
  color: #6c757d;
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
  
  .translation-container {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .translation-arrow {
    transform: rotate(90deg);
    margin: 0;
  }
  
  .examples-grid {
    grid-template-columns: 1fr;
  }
}
</style>
