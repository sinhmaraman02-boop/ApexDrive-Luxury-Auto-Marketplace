import { CartItem, CatalogItem } from '../types/marketplace';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const TOKEN_STORAGE_KEY = 'apex_auth_token';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token: string | null): void {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

export class ApiClientError extends Error {
  status: number;
  details?: Array<{ field: string; message: string }>;

  constructor(
    message: string,
    status: number,
    details?: Array<{ field: string; message: string }>
  ) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiClientError(
      data.message || `Request failed with status ${response.status}`,
      response.status,
      data.details
    );
  }
  return data as T;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'client' | 'concierge' | 'admin';
  tier: string;
  phone?: string;
  corporateEntity?: string;
  gstin?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
}

export interface ConciergeTask {
  _id: string;
  title: string;
  description: string;
  category: 'acquisition' | 'pdi' | 'service' | 'logistics' | 'financing' | 'general';
  priority: 'low' | 'medium' | 'high' | 'vip';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  vehicleRef: string;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface OrderRecord {
  _id: string;
  orderNumber: string;
  status: string;
  pricing: {
    grossSubtotal: number;
    discountAmount: number;
    shippingFee: number;
    gstIncluded: number;
    netTotalDue: number;
  };
  items: CartItem[];
  createdAt: string;
}

export const authApi = {
  register: (payload: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    corporateEntity?: string;
    gstin?: string;
  }) =>
    request<{ success: boolean; token: string; user: AuthUser; message: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { email: string; password: string }) =>
    request<{ success: boolean; token: string; user: AuthUser; message: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getMe: () => request<{ success: boolean; user: AuthUser }>('/auth/me'),

  updateMe: (payload: Partial<AuthUser>) =>
    request<{ success: boolean; user: AuthUser; message: string }>('/auth/me', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
};

export const catalogApi = {
  list: (params?: {
    category?: string;
    brand?: string[];
    minRating?: number;
    q?: string;
    sort?: string;
  }) => {
    const query = new URLSearchParams();
    if (params?.category) query.set('category', params.category);
    if (params?.brand?.length) query.set('brand', params.brand.join(','));
    if (params?.minRating !== undefined) query.set('minRating', String(params.minRating));
    if (params?.q) query.set('q', params.q);
    if (params?.sort) query.set('sort', params.sort);
    const qs = query.toString();
    return request<{ success: boolean; count: number; items: CatalogItem[] }>(
      `/catalog${qs ? `?${qs}` : ''}`
    );
  },

  getByIdOrSlug: (idOrSlug: string) =>
    request<{ success: boolean; item: CatalogItem }>(`/catalog/${encodeURIComponent(idOrSlug)}`),
};

export const tasksApi = {
  list: (params?: { status?: string; priority?: string; category?: string; search?: string }) => {
    const query = new URLSearchParams();
    if (params?.status) query.set('status', params.status);
    if (params?.priority) query.set('priority', params.priority);
    if (params?.category) query.set('category', params.category);
    if (params?.search) query.set('search', params.search);
    const qs = query.toString();
    return request<{ success: boolean; count: number; tasks: ConciergeTask[] }>(
      `/tasks${qs ? `?${qs}` : ''}`
    );
  },

  create: (payload: {
    title: string;
    description?: string;
    category?: ConciergeTask['category'];
    priority?: ConciergeTask['priority'];
    vehicleRef?: string;
    dueDate?: string | null;
  }) =>
    request<{ success: boolean; task: ConciergeTask; message: string }>('/tasks', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  update: (
    id: string,
    payload: Partial<
      Pick<
        ConciergeTask,
        'title' | 'description' | 'category' | 'priority' | 'status' | 'vehicleRef' | 'dueDate'
      >
    >
  ) =>
    request<{ success: boolean; task: ConciergeTask; message: string }>(`/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  remove: (id: string) =>
    request<{ success: boolean; deletedId: string; message: string }>(`/tasks/${id}`, {
      method: 'DELETE',
    }),
};

export const storeApi = {
  getState: () =>
    request<{
      success: boolean;
      cart: CartItem[];
      wishlist: string[];
      compareList: Array<{ id: string; title: string; specSummary: string; thumb: string }>;
    }>('/store'),

  syncCart: (items: CartItem[]) =>
    request<{ success: boolean; cart: CartItem[] }>('/store/cart', {
      method: 'PUT',
      body: JSON.stringify({ items }),
    }),

  toggleWishlist: (itemId: string) =>
    request<{ success: boolean; added: boolean; wishlist: string[] }>('/store/wishlist/toggle', {
      method: 'POST',
      body: JSON.stringify({ itemId }),
    }),

  syncCompare: (
    compareList: Array<{ id: string; title: string; specSummary: string; thumb: string }>
  ) =>
    request<{
      success: boolean;
      compareList: Array<{ id: string; title: string; specSummary: string; thumb: string }>;
    }>('/store/compare', {
      method: 'PUT',
      body: JSON.stringify({ compareList }),
    }),
};

export const ordersApi = {
  create: (payload: {
    items: CartItem[];
    clientDetails: {
      fullName: string;
      corporateEntity: string;
      gstin: string;
      phone: string;
      address: string;
      city: string;
      state: string;
      pincode: string;
      facility: 'primary' | 'alternate';
    };
    logisticsProtocol: 'flatbed' | 'airfreight';
    paymentMethod: 'upi' | 'netbanking' | 'cards' | 'escrow';
    clearingInstitution: string;
    promoCode: string;
  }) =>
    request<{ success: boolean; order: OrderRecord; message: string }>('/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  listMine: () => request<{ success: boolean; count: number; orders: OrderRecord[] }>('/orders'),
};
