<template>
  <div id="app">
    <header class="app-header">
      <div class="container">
        <h1 class="app-title">
          <span class="icon">🔍</span>
          Scrappa Test App
        </h1>
        <p class="app-subtitle">Test the scrappa-nodejs-prod package endpoints</p>
      </div>
    </header>

    <nav class="app-nav">
      <div class="container">
        <router-link to="/" class="nav-link" :class="{ active: $route.name === 'Home' }">
          🏠 Home
        </router-link>
        <router-link to="/google-search" class="nav-link" :class="{ active: $route.name === 'GoogleSearch' }">
          🔍 Google Search
        </router-link>
        <router-link to="/google-images" class="nav-link" :class="{ active: $route.name === 'GoogleImages' }">
          🖼️ Google Images
        </router-link>
        <router-link to="/google-maps" class="nav-link" :class="{ active: $route.name === 'GoogleMaps' }">
          🗺️ Google Maps
        </router-link>
        <router-link to="/google-translate" class="nav-link" :class="{ active: $route.name === 'GoogleTranslate' }">
          🌐 Google Translate
        </router-link>
        <router-link to="/youtube" class="nav-link" :class="{ active: $route.name === 'YouTube' }">
          📺 YouTube
        </router-link>
      </div>
    </nav>

    <main class="app-main">
      <div class="container">
        <router-view />
      </div>
    </main>

    <footer class="app-footer">
      <div class="container">
        <p>&copy; 2024 Scrappa Test App - Testing scrappa-nodejs-prod package</p>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style scoped>
.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem 0;
  text-align: center;
}

.app-title {
  font-size: 2.5rem;
  margin: 0 0 0.5rem 0;
  font-weight: 700;
}

.app-title .icon {
  margin-right: 0.5rem;
}

.app-subtitle {
  font-size: 1.1rem;
  margin: 0;
  opacity: 0.9;
}

.app-nav {
  background: #f8f9fa;
  border-bottom: 1px solid #dee2e6;
  padding: 1rem 0;
}

.nav-link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  margin-right: 0.5rem;
  text-decoration: none;
  color: #495057;
  border-radius: 0.375rem;
  transition: all 0.2s ease;
  font-weight: 500;
}

.nav-link:hover {
  background: #e9ecef;
  color: #212529;
}

.nav-link.active {
  background: #007bff;
  color: white;
}

.app-main {
  min-height: calc(100vh - 200px);
  padding: 2rem 0;
}

.app-footer {
  background: #343a40;
  color: white;
  text-align: center;
  padding: 1.5rem 0;
  margin-top: auto;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}
</style>
