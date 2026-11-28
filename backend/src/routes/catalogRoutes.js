import { Router } from 'express';
import { getCatalogItem, listCatalogItems } from '../controllers/catalogController.js';

const router = Router();

router.get('/', listCatalogItems);
router.get('/:idOrSlug', getCatalogItem);

export default router;
