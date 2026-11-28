import mongoose from 'mongoose';

const specMetricSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true },
    highlight: { type: Boolean, default: false },
  },
  { _id: false }
);

const badgeSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    variant: { type: String, enum: ['secondary', 'primary', 'neutral', 'discount'], default: 'neutral' },
  },
  { _id: false }
);

const catalogItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, index: true },
    category: {
      type: String,
      required: true,
      enum: [
        'supercars',
        'superbikes',
        'oem-spare-parts',
        'performance-accessories',
        'tyres-wheels',
        'electronics',
      ],
      index: true,
    },
    brand: { type: String, required: true, index: true },
    powertrain: { type: String, default: '' },
    condition: { type: [String], default: [] },
    dispatchStatus: { type: [String], default: [] },
    rating: { type: Number, required: true, min: 0, max: 5, default: 4.9 },
    badges: { type: [badgeSchema], default: [] },
    codeLeft: { type: String, default: '' },
    codeRight: { type: String, default: '' },
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    image: { type: String, required: true },
    imageAlt: { type: String, default: '' },
    specs: { type: [specMetricSchema], default: [] },
    priceLabel: { type: String, default: 'Atelier Price' },
    originalPrice: { type: Number, min: 0 },
    price: { type: Number, required: true, min: 0 },
    primaryAction: { type: String, default: 'Add to Cart' },
    secondaryAction: { type: String, default: 'Compare Specs' },
    compareSpecSummary: { type: String, default: '' },
    compareThumb: { type: String, default: '' },
    detailRoute: { type: String },
  },
  { timestamps: true }
);

export const CatalogItem = mongoose.model('CatalogItem', catalogItemSchema);
