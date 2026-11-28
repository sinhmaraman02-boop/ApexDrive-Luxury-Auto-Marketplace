import { Router } from 'express';
import {
  getStoreState,
  syncCart,
  syncCompare,
  toggleWishlist,
} from '../controllers/storeController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { cartSyncSchema, compareSyncSchema, wishlistToggleSchema } from '../validators/schemas.js';

const router = Router();

router.use(protect);

router.get('/', getStoreState);
router.put('/cart', validate(cartSyncSchema), syncCart);
router.post('/wishlist/toggle', validate(wishlistToggleSchema), toggleWishlist);
router.put('/compare', validate(compareSyncSchema), syncCompare);

export default router;
