import { createApp } from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';
import { seedCatalogIfEmpty } from './seed/seedData.js';

async function startServer() {
  try {
    await connectDatabase();
    await seedCatalogIfEmpty();

    const app = createApp();
    app.listen(env.port, () => {
      console.log(`🚀 ApexMotors API running on http://localhost:${env.port}`);
      console.log(`   CORS origins: ${env.corsOrigins.join(', ')}`);
    });
  } catch (error) {
    console.error('❌ Failed to start ApexMotors API:', error.message);
    process.exit(1);
  }
}

startServer();
