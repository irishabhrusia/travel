require('dotenv').config();
const { execSync } = require('child_process');
const path = require('path');

const scripts = [
  { name: 'Admin Account', file: 'seedAdmin.js' },
  { name: 'Destinations & Tours', file: 'seedData.js' },
  { name: 'Video Reviews', file: 'seedVideoReviews.js' },
  { name: 'Global Site Settings', file: 'seedSettings.js' },
  { name: 'Cabs Fleet', file: 'seedCabs.js' },
  { name: 'Hero Section', file: 'seedHero.js' },
  { name: 'Hotels & Flights Deals', file: 'seedHotelDeals.js' },
  { name: 'Newsletter Subscribers', file: 'seedSubscribers.js' },
  { name: 'About Us Content', file: 'seedAbout.js' },
];

console.log('🌱 Starting Complete Database Seeding for YTC Travel...\n');
console.log('========================================================');

let allPassed = true;

for (const script of scripts) {
  console.log(`\n▶️ Seeding [${script.name}] (${script.file})...`);
  try {
    const fullPath = path.join(__dirname, script.file);
    execSync(`node "${fullPath}"`, {
      stdio: 'inherit',
      cwd: path.join(__dirname, '..'),
    });
  } catch (err) {
    console.error(`❌ Failed to seed ${script.name}:`, err.message);
    allPassed = false;
    break;
  }
}

console.log('\n========================================================');
if (allPassed) {
  console.log('✨ ALL DATABASE SEEDERS COMPLETED SUCCESSFULLY! ✨');
  console.log('Your YTC Travel backend is fully populated with production-ready data.\n');
  process.exit(0);
} else {
  console.error('❌ Seeding process encountered errors. Please check the logs above.\n');
  process.exit(1);
}

