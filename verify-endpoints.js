import scrappaService from './src/services/scrappaService.js'

// Test configuration
const API_KEY = 'test-api-key' // This will fail with 401, but we can test the endpoints
const BASE_URL = 'https://app.scrappa.co/api'

// Test data
const testData = {
  maps: {
    autocomplete: 'Manila',
    advancedSearch: {
      query: 'restaurants in Manila',
      zoom: 5,
      lat: 14.5995,
      lon: 120.9842,
      limit: 5
    },
    simpleSearch: 'restaurants in Manila',
    businessId: '0x3397d32e0a1a024f:0x6d9ee9a72ebf08a2', // Example business ID
    reviewId: 'example-review-id',
    reviews: {
      business_id: '0x3397d32e0a1a024f:0x6d9ee9a72ebf08a2',
      sort: 1,
      limit: 5
    },
    singleReview: {
      review_id: 'example-review-id',
      business_id: '0x3397d32e0a1a024f:0x6d9ee9a72ebf08a2'
    }
  },
  search: {
    query: 'Nice dog',
    params: { limit: 5 }
  },
  images: {
    query: 'Nice dog',
    params: { limit: 5 }
  },
  translate: {
    text: 'Good Morning',
    source: 'en',
    target: 'tl'
  },
  youtube: {
    url: 'https://youtu.be/sUtRcpma8iU'
  }
}

// Test results tracking
const results = {
  passed: 0,
  failed: 0,
  tests: []
}

// Helper function to run a test
async function runTest(name, testFunction) {
  console.log(`\n🧪 Testing: ${name}`)
  try {
    const result = await testFunction()
    if (result.success) {
      console.log(`✅ PASSED: ${name}`)
      console.log(`   Response keys: ${Object.keys(result.data.results).join(', ')}`)
      results.passed++
      results.tests.push({ name, status: 'PASSED', data: result.data })
    } else {
      console.log(`❌ FAILED: ${name}`)
      console.log(`   Error: ${result.error}`)
      results.failed++
      results.tests.push({ name, status: 'FAILED', error: result.error })
    }
  } catch (error) {
    console.log(`❌ FAILED: ${name}`)
    console.log(`   Exception: ${error.message}`)
    results.failed++
    results.tests.push({ name, status: 'FAILED', error: error.message })
  }
}

// Initialize the service
console.log('🚀 Initializing Scrappa Service...')
try {
  scrappaService.initialize(API_KEY, BASE_URL)
  console.log('✅ Service initialized successfully')
} catch (error) {
  console.log('❌ Failed to initialize service:', error.message)
  process.exit(1)
}

// Run all tests
async function runAllTests() {
  console.log('\n📋 Starting Endpoint Verification Tests...')
  console.log('='.repeat(50))

  // Google Maps Tests
  console.log('\n🗺️  GOOGLE MAPS ENDPOINTS')
  console.log('-'.repeat(30))
  
  await runTest('Maps Autocomplete', () => 
    scrappaService.mapsAutocomplete(testData.maps.autocomplete)
  )
  
  await runTest('Maps Advanced Search', () => 
    scrappaService.mapsAdvancedSearch(testData.maps.advancedSearch.query, testData.maps.advancedSearch)
  )
  
  await runTest('Maps Simple Search', () => 
    scrappaService.mapsSimpleSearch(testData.maps.simpleSearch)
  )
  
  await runTest('Maps Business Details', () => 
    scrappaService.mapsBusinessDetails(testData.maps.businessId)
  )
  
  await runTest('Maps Google Reviews', () => 
    scrappaService.mapsReviews(testData.maps.reviews.business_id, testData.maps.reviews)
  )
  
  await runTest('Maps Single Review', () => 
    scrappaService.mapsSingleReview(testData.maps.singleReview.review_id, testData.maps.singleReview.business_id)
  )

  // Google Search Tests
  console.log('\n🔍 GOOGLE SEARCH ENDPOINTS')
  console.log('-'.repeat(30))
  
  await runTest('Google Search', () => 
    scrappaService.googleSearch(testData.search.query, testData.search.params)
  )

  // Google Images Tests
  console.log('\n🖼️  GOOGLE IMAGES ENDPOINTS')
  console.log('-'.repeat(30))
  
  await runTest('Google Images', () => 
    scrappaService.googleImages(testData.images.query, testData.images.params)
  )

  // Google Translate Tests
  console.log('\n🌐 GOOGLE TRANSLATE ENDPOINTS')
  console.log('-'.repeat(30))
  
  await runTest('Google Translate', () => 
    scrappaService.googleTranslate(testData.translate)
  )

  // YouTube Tests
  console.log('\n📺 YOUTUBE ENDPOINTS')
  console.log('-'.repeat(30))
  
  await runTest('YouTube Video', () => 
    scrappaService.youtubeVideo(testData.youtube.url)
  )

  // Print summary
  console.log('\n📊 TEST SUMMARY')
  console.log('='.repeat(50))
  console.log(`✅ Passed: ${results.passed}`)
  console.log(`❌ Failed: ${results.failed}`)
  console.log(`📈 Success Rate: ${((results.passed / (results.passed + results.failed)) * 100).toFixed(1)}%`)

  if (results.failed > 0) {
    console.log('\n❌ FAILED TESTS:')
    results.tests
      .filter(test => test.status === 'FAILED')
      .forEach(test => {
        console.log(`   - ${test.name}: ${test.error}`)
      })
  }

  console.log('\n🎉 Endpoint verification complete!')
}

// Run the tests
runAllTests().catch(console.error)
