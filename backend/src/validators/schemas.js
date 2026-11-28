import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Valid email address is required').toLowerCase(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password cannot exceed 128 characters'),
  phone: z.string().trim().max(25).optional(),
  corporateEntity: z.string().trim().max(120).optional(),
  gstin: z.string().trim().max(20).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Valid email address is required').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  phone: z.string().trim().max(25).optional(),
  corporateEntity: z.string().trim().max(120).optional(),
  gstin: z.string().trim().max(20).optional(),
  address: z
    .object({
      street: z.string().trim().max(240).optional(),
      city: z.string().trim().max(80).optional(),
      state: z.string().trim().max(80).optional(),
      pincode: z.string().trim().max(12).optional(),
    })
    .optional(),
});

export const createTaskSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters').max(160),
  description: z.string().trim().max(2000).optional().default(''),
  category: z
    .enum(['acquisition', 'pdi', 'service', 'logistics', 'financing', 'general'])
    .optional()
    .default('general'),
  priority: z.enum(['low', 'medium', 'high', 'vip']).optional().default('medium'),
  status: z
    .enum(['pending', 'in_progress', 'completed', 'cancelled'])
    .optional()
    .default('pending'),
  vehicleRef: z.string().trim().max(120).optional().default(''),
  dueDate: z.string().datetime().nullable().optional(),
});

export const updateTaskSchema = z
  .object({
    title: z.string().trim().min(2).max(160).optional(),
    description: z.string().trim().max(2000).optional(),
    category: z
      .enum(['acquisition', 'pdi', 'service', 'logistics', 'financing', 'general'])
      .optional(),
    priority: z.enum(['low', 'medium', 'high', 'vip']).optional(),
    status: z.enum(['pending', 'in_progress', 'completed', 'cancelled']).optional(),
    vehicleRef: z.string().trim().max(120).optional(),
    dueDate: z.string().datetime().nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided to update',
  });

export const cartSyncSchema = z.object({
  items: z.array(
    z.object({
      id: z.string().min(1),
      title: z.string().min(1),
      subtitle: z.string().optional().default(''),
      partCode: z.string().optional().default(''),
      warrantyLabel: z.string().optional().default(''),
      unitPrice: z.number().nonnegative(),
      quantity: z.number().int().min(1),
      image: z.string().optional().default(''),
      imageAlt: z.string().optional().default(''),
    })
  ),
});

export const wishlistToggleSchema = z.object({
  itemId: z.string().trim().min(1, 'itemId is required'),
});

export const compareSyncSchema = z.object({
  compareList: z
    .array(
      z.object({
        id: z.string().min(1),
        title: z.string().min(1),
        specSummary: z.string().optional().default(''),
        thumb: z.string().optional().default(''),
      })
    )
    .max(3, 'Maximum 3 items can be compared'),
});

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().min(1),
        title: z.string().min(1),
        subtitle: z.string().optional().default(''),
        partCode: z.string().optional().default(''),
        warrantyLabel: z.string().optional().default(''),
        unitPrice: z.number().nonnegative(),
        quantity: z.number().int().min(1),
        image: z.string().optional().default(''),
      })
    )
    .min(1, 'Order must contain at least one item'),
  clientDetails: z.object({
    fullName: z.string().trim().min(2, 'Full name is required'),
    corporateEntity: z.string().trim().optional().default(''),
    gstin: z.string().trim().optional().default(''),
    phone: z.string().trim().min(6, 'Valid phone number is required'),
    address: z.string().trim().min(5, 'Delivery address is required'),
    city: z.string().trim().min(2, 'City is required'),
    state: z.string().trim().min(2, 'State is required'),
    pincode: z.string().trim().regex(/^\d{6}$/, 'Valid 6-digit Indian PIN code is required'),
    facility: z.enum(['primary', 'alternate']).optional().default('primary'),
  }),
  logisticsProtocol: z.enum(['flatbed', 'airfreight']).default('flatbed'),
  paymentMethod: z.enum(['upi', 'netbanking', 'cards', 'escrow']).default('cards'),
  clearingInstitution: z.string().trim().min(2).default('HDFC BANK'),
  promoCode: z.string().trim().optional().default(''),
});
