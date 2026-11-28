import { connectDatabase } from '../config/db.js';
import { CatalogItem } from '../models/CatalogItem.js';
import { SEED_CATALOG_ITEMS } from './seedData.js';

async function run() {
  await connectDatabase();
  for (const item of SEED_CATALOG_ITEMS) {
    await CatalogItem.findOneAndUpdate({ id: item.id }, item, {
      upsert: true,
      new: true,
    });
  }
  console.log(`✅ Upserted ${SEED_CATALOG_ITEMS.length} catalog items.`);
  process.exit(0);
}

run().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
