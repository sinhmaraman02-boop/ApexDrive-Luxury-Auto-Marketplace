import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    partCode: { type: String, default: '' },
    warrantyLabel: { type: String, default: '' },
    unitPrice: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    image: { type: String, default: '' },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: [(v) => Array.isArray(v) && v.length > 0, 'Order must contain at least one item'],
    },
    clientDetails: {
      fullName: { type: String, required: true, trim: true },
      corporateEntity: { type: String, trim: true, default: '' },
      gstin: { type: String, trim: true, uppercase: true, default: '' },
      phone: { type: String, required: true, trim: true },
      address: { type: String, required: true, trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, required: true, trim: true },
      pincode: { type: String, required: true, trim: true },
      facility: { type: String, enum: ['primary', 'alternate'], default: 'primary' },
    },
    logisticsProtocol: {
      type: String,
      enum: ['flatbed', 'airfreight'],
      default: 'flatbed',
    },
    paymentMethod: {
      type: String,
      enum: ['upi', 'netbanking', 'cards', 'escrow'],
      default: 'cards',
    },
    clearingInstitution: {
      type: String,
      default: 'HDFC BANK',
    },
    promoCode: {
      type: String,
      default: '',
    },
    pricing: {
      grossSubtotal: { type: Number, required: true, min: 0 },
      discountAmount: { type: Number, required: true, min: 0 },
      shippingFee: { type: Number, required: true, min: 0 },
      gstIncluded: { type: Number, required: true, min: 0 },
      netTotalDue: { type: Number, required: true, min: 0 },
    },
    status: {
      type: String,
      enum: ['authorized', 'processing', 'dispatched', 'delivered'],
      default: 'authorized',
    },
  },
  { timestamps: true }
);

export const Order = mongoose.model('Order', orderSchema);
