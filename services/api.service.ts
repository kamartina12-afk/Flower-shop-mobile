export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  category: 'roses' | 'tulips' | 'sunflowers' | 'mixed' | 'orchids';
  inStock: boolean;
  rating: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: { productId: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Rose Bouquet',
    price: 49.99,
    originalPrice: 59.99,
    image: '🌹',
    description: 'A beautiful bouquet of 12 fresh red roses',
    category: 'roses',
    inStock: true,
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Tulip Collection',
    price: 39.99,
    image: '🌷',
    description: 'Colorful tulips perfect for any occasion',
    category: 'tulips',
    inStock: true,
    rating: 4.6,
  },
  {
    id: '3',
    name: 'Sunflower Bundle',
    price: 34.99,
    originalPrice: 44.99,
    image: '🌻',
    description: 'Bright sunflowers to light up your day',
    category: 'sunflowers',
    inStock: true,
    rating: 4.9,
  },
  {
    id: '4',
    name: 'Mixed Wildflowers',
    price: 44.99,
    image: '🌼',
    description: 'Assorted wildflowers in a rustic arrangement',
    category: 'mixed',
    inStock: true,
    rating: 4.7,
  },
  {
    id: '5',
    name: 'Orchid Paradise',
    price: 69.99,
    originalPrice: 79.99,
    image: '🌺',
    description: 'Elegant orchids in a decorative pot',
    category: 'orchids',
    inStock: true,
    rating: 5.0,
  },
  {
    id: '6',
    name: 'Lavender Dreams',
    price: 29.99,
    image: '💐',
    description: 'Soothing lavender bouquet with eucalyptus',
    category: 'mixed',
    inStock: false,
    rating: 4.5,
  },
];

class ApiService {
  private async delay(ms: number = 500): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async getProducts(): Promise<Product[]> {
    await this.delay(800);
    return [...MOCK_PRODUCTS];
  }

  async getFeaturedProducts(): Promise<Product[]> {
    await this.delay(600);
    return MOCK_PRODUCTS.filter((p) => p.originalPrice);
  }

  async getProductById(id: string): Promise<Product | null> {
    await this.delay(400);
    return MOCK_PRODUCTS.find((p) => p.id === id) || null;
  }

  async getProductsByCategory(category: Product['category']): Promise<Product[]> {
    await this.delay(500);
    return MOCK_PRODUCTS.filter((p) => p.category === category);
  }

  async searchProducts(query: string): Promise<Product[]> {
    await this.delay(400);
    const lowerQuery = query.toLowerCase();
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
    );
  }

  async createOrder(items: { productId: string; quantity: number }[]): Promise<Order> {
    await this.delay(1000);

    const orderNumber = `ORD-${Date.now()}`;
    const orderItems = items.map((item) => {
      const product = MOCK_PRODUCTS.find((p) => p.id === item.productId);
      return {
        productId: item.productId,
        quantity: item.quantity,
        price: product?.price || 0,
      };
    });

    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return {
      id: Date.now().toString(),
      orderNumber,
      items: orderItems,
      total,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
  }

  async getOrders(): Promise<Order[]> {
    await this.delay(700);
    return [
      {
        id: '1',
        orderNumber: 'ORD-1701234567890',
        items: [
          { productId: '1', quantity: 2, price: 49.99 },
          { productId: '3', quantity: 1, price: 34.99 },
        ],
        total: 134.97,
        status: 'delivered',
        createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      },
      {
        id: '2',
        orderNumber: 'ORD-1701234567891',
        items: [{ productId: '5', quantity: 1, price: 69.99 }],
        total: 69.99,
        status: 'shipped',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
    ];
  }
}

export const apiService = new ApiService();
