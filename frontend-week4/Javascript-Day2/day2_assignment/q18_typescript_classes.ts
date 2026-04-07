enum OrderStatus{
    Pending,
    Processing,
    Shipped,
    Delivered,
    Cancelled
}
interface Product{
    id:string,
    name:string,
    price:number,
    category:string,
    stock:number
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface Address {
  street: string;
  city: string;
  zip: string;
  country: string;
}

interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  address: Address;
}



type createProduct=Omit<Product,"id">
type updateProduct=Partial<Product>
type productSummary=Pick<Product,"id"|"name"|"category">


function isProduct(obj:any):obj is Product{
    return obj&& typeof obj.id ==="string" && typeof obj.price==="number"
}

function isOrder(obj:any):obj is Order{
    return obj&&typeof obj.id=="string" && typeof obj.total==="number"
}

function generateId(): string {
  return "order_" + Math.random().toString(36).substr(2, 9);
}



class Cart {
  private items: CartItem[] = [];

  addItem(product: Product, quantity: number): void {
    if (quantity <= 0) {
      throw new Error("Quantity must be positive");
    }

    if (product.stock < quantity) {
      throw new Error("Insufficient stock");
    }

    const existing = this.items.find(i => i.product.id === product.id);

    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ product, quantity });
    }
  }

  removeItem(productId: string): void {
    this.items = this.items.filter(i => i.product.id !== productId);
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }

    const item = this.items.find(i => i.product.id === productId);
    if (!item) return;

    if (item.product.stock < quantity) {
      throw new Error("Insufficient stock");
    }

    item.quantity = quantity;
  }

  getTotal(): number {
    return this.items.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);
  }

  getItemCount(): number {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  checkout(address: Address): Order {
    if (this.items.length === 0) {
      throw new Error("Cart is empty");
    }

    // Validate stock again
    this.items.forEach(item => {
      if (item.quantity > item.product.stock) {
        throw new Error(`Insufficient stock for ${item.product.name}`);
      }
    });

    const order: Order = {
      id: generateId(),
      items: [...this.items],
      total: this.getTotal(),
      status: OrderStatus.Pending,
      address
    };

    // Clear cart after checkout
    this.items = [];

    return order;
  }
}


const cart = new Cart();

const product: Product = {
  id: "p1",
  name: "Laptop",
  price: 999,
  category: "Electronics",
  stock: 10
};

cart.addItem(product, 2);

console.log(cart.getTotal()); 
console.log(cart.getItemCount());
const order = cart.checkout({
  street: "123 Main",
  city: "NYC",
  zip: "10001",
  country: "US"
});

console.log(order.status === OrderStatus.Pending);
console.log(order.total === 1998);