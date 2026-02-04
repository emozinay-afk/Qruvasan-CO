// Sepet Yönetim Sistemi - Qruvasan Co

const Cart = {
    items: [],

    init() {
        const saved = localStorage.getItem('qruvasan_cart');
        if (saved) {
            this.items = JSON.parse(saved);
        }
        this.updateCartBadge();
    },

    save() {
        localStorage.setItem('qruvasan_cart', JSON.stringify(this.items));
        this.updateCartBadge();
    },

    addItem(name, price, quantity = 1) {
        const existing = this.items.find(item => item.name === name);
        if (existing) {
            existing.quantity += quantity;
        } else {
            this.items.push({ name, price, quantity });
        }
        this.save();
    },

    updateItem(name, quantity) {
        const item = this.items.find(item => item.name === name);
        if (item) {
            item.quantity = quantity;
            if (item.quantity <= 0) {
                this.removeItem(name);
            } else {
                this.save();
            }
        }
    },

    removeItem(name) {
        this.items = this.items.filter(item => item.name !== name);
        this.save();
    },

    getTotal() {
        return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    getTotalItems() {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    },

    clear() {
        this.items = [];
        this.save();
    },

    updateCartBadge() {
        const badge = document.getElementById('cart-badge');
        const count = this.getTotalItems();
        if (badge) {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        }
    }
};

// Sayfa yüklendiğinde sepeti başlat
document.addEventListener('DOMContentLoaded', () => {
    Cart.init();
});
