import { CatalogItem } from '../models/CatalogItem.js';
import { ApiError, asyncHandler } from '../utils/apiError.js';

export const listCatalogItems = asyncHandler(async (req, res) => {
  const { category, brand, minRating, q, sort } = req.query;

  const filter = {};
  if (category) {
    filter.category = String(category);
  }
  if (brand) {
    const brands = String(brand)
      .split(',')
      .map((b) => b.trim())
      .filter(Boolean);
    if (brands.length > 0) {
      filter.brand = { $in: brands };
    }
  }
  if (minRating !== undefined && !Number.isNaN(Number(minRating))) {
    filter.rating = { $gte: Number(minRating) };
  }
  if (q && String(q).trim()) {
    const regex = new RegExp(String(q).trim(), 'i');
    filter.$or = [
      { title: regex },
      { subtitle: regex },
      { brand: regex },
      { codeLeft: regex },
      { codeRight: regex },
    ];
  }

  let sortOption = { createdAt: 1 };
  if (sort === 'price-desc' || sort === 'hp-desc') sortOption = { price: -1 };
  else if (sort === 'price-asc') sortOption = { price: 1 };
  else if (sort === 'rating') sortOption = { rating: -1 };

  const items = await CatalogItem.find(filter).sort(sortOption);

  res.status(200).json({
    success: true,
    count: items.length,
    items,
  });
});

export const getCatalogItem = asyncHandler(async (req, res) => {
  const { idOrSlug } = req.params;
  const item = await CatalogItem.findOne({
    $or: [{ id: idOrSlug }, { slug: idOrSlug }],
  });

  if (!item) {
    throw new ApiError(404, `Catalog item "${idOrSlug}" not found.`);
  }

  res.status(200).json({
    success: true,
    item,
  });
});
