import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    partCode: { type: String, default: '' },
    warrantyLabel: { type: String, default: '' },
    unitPrice: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1, default: 1 },
    image: { type: String, default: '' },
    imageAlt: { type: String, default: '' },
  },
  { _id: false }
);

const compareSlotSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    specSummary: { type: String, default: '' },
    thumb: { type: String, default: '' },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false,
    },
    role: {
      type: String,
      enum: ['client', 'concierge', 'admin'],
      default: 'client',
    },
    tier: {
      type: String,
      default: 'APEX BLACK TIER',
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    corporateEntity: {
      type: String,
      trim: true,
      default: '',
    },
    gstin: {
      type: String,
      trim: true,
      uppercase: true,
      default: '',
    },
    address: {
      street: { type: String, trim: true, default: '' },
      city: { type: String, trim: true, default: '' },
      state: { type: String, trim: true, default: '' },
      pincode: { type: String, trim: true, default: '' },
    },
    wishlist: {
      type: [String],
      default: [],
    },
    cart: {
      type: [cartItemSchema],
      default: [],
    },
    compareList: {
      type: [compareSlotSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre('save', async function hashPasswordIfModified(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id.toString(),
    name: this.name,
    email: this.email,
    role: this.role,
    tier: this.tier,
    phone: this.phone,
    corporateEntity: this.corporateEntity,
    gstin: this.gstin,
    address: this.address,
    wishlist: this.wishlist,
    cart: this.cart,
    compareList: this.compareList,
    createdAt: this.createdAt,
  };
};

export const User = mongoose.model('User', userSchema);
