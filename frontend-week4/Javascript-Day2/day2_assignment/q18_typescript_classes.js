"use strict";
var OrderStatus;
(function (OrderStatus) {
    OrderStatus[OrderStatus["Pending"] = 0] = "Pending";
    OrderStatus[OrderStatus["Processing"] = 1] = "Processing";
    OrderStatus[OrderStatus["Shipped"] = 2] = "Shipped";
    OrderStatus[OrderStatus["Delivered"] = 3] = "Delivered";
    OrderStatus[OrderStatus["Cancelled"] = 4] = "Cancelled";
})(OrderStatus || (OrderStatus = {}));
function isProduct(obj) {
    return obj && typeof obj.id === "string" && typeof obj.price === "number";
}
function isOrder(obj) {
    return obj && typeof obj.id == "string" && typeof obj.total === "number";
}
function generateId() {
    return "order_" + Math.random().toString(36).substr(2, 9);
}
class Cart {
    items = [];
    addItem(product, quantity) {
        if (quantity <= 0) {
            throw new Error("Quantity must be positive");
        }
        if (product.stock < quantity) {
            throw new Error("Insufficient stock");
        }
        const existing = this.items.find(i => i.product.id === product.id);
        if (existing) {
            existing.quantity += quantity;
        }
        else {
            this.items.push({ product, quantity });
        }
    }
    removeItem(productId) {
        this.items = this.items.filter(i => i.product.id !== productId);
    }
    updateQuantity(productId, quantity) {
        if (quantity <= 0) {
            this.removeItem(productId);
            return;
        }
        const item = this.items.find(i => i.product.id === productId);
        if (!item)
            return;
        if (item.product.stock < quantity) {
            throw new Error("Insufficient stock");
        }
        item.quantity = quantity;
    }
    getTotal() {
        return this.items.reduce((sum, item) => {
            return sum + item.product.price * item.quantity;
        }, 0);
    }
    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }
    checkout(address) {
        if (this.items.length === 0) {
            throw new Error("Cart is empty");
        }
        // Validate stock again
        this.items.forEach(item => {
            if (item.quantity > item.product.stock) {
                throw new Error(`Insufficient stock for ${item.product.name}`);
            }
        });
        const order = {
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
const product = {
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
