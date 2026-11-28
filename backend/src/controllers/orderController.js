import crypto from 'crypto';
import { Order } from '../models/Order.js';
import { ApiError, asyncHandler } from '../utils/apiError.js';

export const createOrder = asyncHandler(async (req, res) => {
  const { items, clientDetails, logisticsProtocol, paymentMethod, clearingInstitution, promoCode } =
    req.body;

  const grossSubtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const promoApplied = promoCode.trim().toUpperCase() === 'APEXVIP5';
  const discountAmount = promoApplied ? Math.round(grossSubtotal * 0.05) : 0;
  const shippingFee = logisticsProtocol === 'airfreight' ? 1800 : 0;
  const netTotalDue = Math.max(0, grossSubtotal - discountAmount + shippingFee);
  const gstIncluded = Math.round(netTotalDue * 0.18);

  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  const orderNumber = `APX-ORD-${Date.now().toString().slice(-4)}-${suffix}-IN`;

  const order = await Order.create({
    orderNumber,
    user: req.user ? req.user._id : null,
    items,
    clientDetails,
    logisticsProtocol,
    paymentMethod,
    clearingInstitution,
    promoCode: promoApplied ? 'APEXVIP5' : '',
    pricing: {
      grossSubtotal,
      discountAmount,
      shippingFee,
      gstIncluded,
      netTotalDue,
    },
    status: 'authorized',
  });

  if (req.user) {
    req.user.cart = [];
    await req.user.save();
  }

  res.status(201).json({
    success: true,
    message: `Commission authorized (${order.orderNumber}).`,
    order,
  });
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { user: req.user._id };
  const orders = await Order.find(filter).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: orders.length,
    orders,
  });
});

export const getOrderByNumber = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ orderNumber: req.params.orderNumber });
  if (!order) {
    throw new ApiError(404, 'Order not found.');
  }

  if (
    order.user &&
    req.user &&
    req.user.role !== 'admin' &&
    order.user.toString() !== req.user._id.toString()
  ) {
    throw new ApiError(403, 'Not authorized to view this order.');
  }

  res.status(200).json({
    success: true,
    order,
  });
});
