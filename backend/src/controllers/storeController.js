import { asyncHandler } from '../utils/apiError.js';

export const getStoreState = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    cart: req.user.cart || [],
    wishlist: req.user.wishlist || [],
    compareList: req.user.compareList || [],
  });
});

export const syncCart = asyncHandler(async (req, res) => {
  req.user.cart = req.body.items;
  await req.user.save();

  res.status(200).json({
    success: true,
    cart: req.user.cart,
  });
});

export const toggleWishlist = asyncHandler(async (req, res) => {
  const { itemId } = req.body;
  const current = req.user.wishlist || [];
  const exists = current.includes(itemId);

  req.user.wishlist = exists ? current.filter((id) => id !== itemId) : [...current, itemId];
  await req.user.save();

  res.status(200).json({
    success: true,
    added: !exists,
    wishlist: req.user.wishlist,
  });
});

export const syncCompare = asyncHandler(async (req, res) => {
  req.user.compareList = req.body.compareList;
  await req.user.save();

  res.status(200).json({
    success: true,
    compareList: req.user.compareList,
  });
});
