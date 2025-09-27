const axios = require('axios');

const API_BASE_URL = 'http://localhost:8080';

const sampleProducts = [
  {
    name: "MacBook Pro",
    description: "Apple MacBook Pro 16-inch with M2 Pro chip, 16GB RAM, 512GB SSD",
    price: 2499.99
  },
  {
    name: "iPhone 15 Pro",
    description: "Latest iPhone with A17 Pro chip, 128GB storage, Titanium design",
    price: 999.99
  },
  {
    name: "AirPods Pro",
    description: "Active Noise Cancellation, Spatial Audio, up to 6 hours listening time",
    price: 249.99
  },
  {
    name: "iPad Air",
    description: "10.9-inch iPad Air with M1 chip, 64GB Wi-Fi model",
    price: 599.99
  },
  {
    name: "Apple Watch Series 9",
    description: "GPS + Cellular, 45mm, Sport Band, Health and fitness tracking",
    price: 429.99
  }
];

async function addSampleProducts() {
  console.log('Adding sample products...');
  
  for (const product of sampleProducts) {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/products`, product);
      console.log(`✅ Added: ${product.name} - $${product.price}`);
    } catch (error) {
      console.log(`❌ Failed to add ${product.name}:`, error.response?.data || error.message);
    }
  }
  
  console.log('\nFetching all products...');
  try {
    const response = await axios.get(`${API_BASE_URL}/api/products`);
    console.log(`📦 Total products: ${response.data.length}`);
    response.data.forEach(p => {
      console.log(`   ${p.id}: ${p.name} - $${p.price}`);
    });
  } catch (error) {
    console.log('❌ Failed to fetch products:', error.message);
  }
}

addSampleProducts();
