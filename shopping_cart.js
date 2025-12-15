// shopping_cart.js

const CART_KEY = 'cart';
const PRODUCTS_KEY = 'productsData'; 
const ORDERS_KEY = 'ordersData'; // Kunci untuk menyimpan data pesanan
const FALLBACK_IMAGE = 'displaytoko.jpg'; // Gambar default jika link gambar produk rusak

// --- DATA DUMMY AWAL (Digunakan untuk inisialisasi Local Storage) ---
const initialProductsData = [
    { id: 1, name: "HP PROBOOK 850 G6", brand: "HP", ram_gb: 8, price: 6999000, image: "laptop1.jpg", specs: "Intel Core I5-8365U, RAM 8 GB DDR4, SSD 256GB, Layar 14 inch HD", keywords: "HP PROBOOK I5 8GB 256GB G6", stock: 10 },
    { id: 2, name: "HP PROBOOK 445 G8", brand: "HP", ram_gb: 16, price: 7499000, image: "laptop2.jpg", specs: "AMD Ryzen 5 5600U, RAM 16 GB DDR-4, SSD 512 GB, Layar 14 inch", keywords: "HP PROBOOK RYZEN 5 16GB 512GB G8", stock: 20 },
    { id: 3, name: "DELL CHROMEBOOK 3100 2IN1", brand: "DELL", ram_gb: 4, price: 2799000, image: "laptop3.jpg", specs: "INTEL CELERON N4020, RAM 4 GB DDR-4, SSD 128 GB, Layar 12 inch TOUCHSCREEN", keywords: "DELL CHROMEBOOK CELERON 4GB 128GB 2IN1 TOUCHSCREEN", stock: 0 },
    { id: 4, name: "ADVAN SOULMATE", brand: "ADVAN", ram_gb: 4, price: 3499000, image: "laptop4.jpg", specs: "Intel Gemini Lake N4020, RAM 4 GB DDR4, EMMC 128GB, Layar 14 inch", keywords: "ADVAN SOULMATE CELERON 4GB 128GB", stock: 5 },
    { id: 5, name: "HP ELITEBOOK 840 G6", brand: "HP", ram_gb: 8, price: 6499000, image: "laptop5.jpg", specs: "Intel Core I5-8365U, RAM 8 GB DDR4, SSD 256GB, Layar 14 inch HD", keywords: "HP ELITEBOOK I5 8GB 256GB G6", stock: 5 },
    { id: 6, name: "LENOVO IDEAPAD D330", brand: "LENOVO", ram_gb: 4, price: 2499000, image: "laptop6.jpg", specs: "Intel Celeron N4000, RAM 4 GB DDR3, EMMC 128GB, Layar 12 inch touchscreen", keywords: "LENOVO IDEAPAD CELERON 4GB 128GB D330 TOUCHSCREEN", stock: 14 },
    { id: 7, name: "HP 14S-DQ3888TU", brand: "HP", ram_gb: 8, price: 6299000, image: "laptop7.jpg", specs: "Intel Celeron N4500, Ram 8 GB DDR4, Ssd 512 GB, Layar 14 inch", keywords: "HP 14S CELERON 8GB 512GB DQ3888TU", stock: 1 },
    { id: 8, name: "LENOVO THINKPAD X13 YOGA", brand: "LENOVO", ram_gb: 16, price: 6299000, image: "laptop8.jpg", specs: "INTEL CORE I5-10310U, RAM 16 GB DDR-4, SSD 256 GB, Layar 14 inch", keywords: "LENOVO THINKPAD I5 16GB 256GB YOGA", stock: 6 },
    { id: 9, name: "Laptop Pelajar Entry Level (A)", brand: "UNKNOWN", ram_gb: 8, price: 7999000, image: "laptop9.jpg", specs: "Sempurna untuk tugas sekolah dan browsing harian", keywords: "PELAJAR ENTRY LEVEL MURAH", stock: 0 },
    { id: 10, name: "DELL XPS 13 (High End)", brand: "DELL", ram_gb: 16, price: 12500000, image: "laptop10.jpg", specs: "Core i7 Gen 11, 16GB RAM, 1TB SSD, Layar 13.4 inch 4K", keywords: "DELL XPS I7 16GB 4K", stock: 3 },
    { id: 11, name: "LENOVO Legion 5 (Gaming)", brand: "LENOVO", ram_gb: 16, price: 14999000, image: "laptop11.jpg", specs: "Ryzen 7, 16GB RAM, RTX 3050, Layar 15.6 inch 144Hz", keywords: "GAMING RYZEN 7 RTX", stock: 7 }
];

// --- FUNGSI PRODUK (CRUD) ---

/** Mengambil data produk dari Local Storage. Jika kosong, inisialisasi dengan data dummy. */
function getProducts() {
    let products;
    try {
        products = JSON.parse(localStorage.getItem(PRODUCTS_KEY));
    } catch (e) {
        console.error("Local Storage produk rusak, menggunakan data default.");
        products = null;
    }
    
    if (!products || products.length === 0 || !Array.isArray(products)) { 
        console.log("Menginisialisasi Local Storage dengan data dummy.");
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(initialProductsData));
        products = initialProductsData;
    }
    return products;
}

/** Menyimpan data produk ke Local Storage. */
function saveProducts(products) {
    try {
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
        // Memicu event agar halaman lain (index.html, keranjang.html) merender ulang
        window.dispatchEvent(new Event('storage')); 
    } catch (error) {
        console.error("Gagal menyimpan data produk:", error);
        alert("Gagal menyimpan produk. LocalStorage mungkin penuh.");
    }
}

/** Mengambil stok produk berdasarkan ID. */
function getProductStock(id) {
    const products = getProducts();
    const product = products.find(p => p.id === id);
    return product && typeof product.stock === 'number' ? product.stock : 0;
}

// --- FUNGSI KERANJANG (CART) ---

/** Mengambil isi keranjang dari Local Storage. */
function getCart() {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
}

/** Menyimpan isi keranjang ke Local Storage. */
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }
    window.dispatchEvent(new Event('storage')); 
}

/** Menambahkan item baru atau menambah kuantitas item yang sudah ada ke keranjang. */
function addToCart(product) {
    let cart = getCart();
    const existingItemIndex = cart.findIndex(item => item.id === product.id);
    const stock = getProductStock(product.id); 

    if (existingItemIndex > -1) {
        if (cart[existingItemIndex].qty + product.qty <= stock) {
            cart[existingItemIndex].qty += product.qty;
        } else {
             alert(`Stok hanya tersisa ${stock} unit.`);
        }
    } else {
         if (product.qty <= stock && product.qty > 0) {
            cart.push(product);
        } else if (product.qty > stock) {
             alert(`Stok hanya tersisa ${stock} unit.`);
        }
    }
    saveCart(cart);
}

/** Memperbarui tampilan jumlah item di header/navigasi. */
function updateCartCount() {
    const cart = getCart();
    const countElement = document.getElementById('cart-item-count');
    
    if (countElement) {
        const totalItems = cart.length; 
        countElement.textContent = totalItems.toString();
    }
}

/** Mengosongkan keranjang belanja (dipanggil setelah checkout). */
function clearCart() {
    localStorage.removeItem(CART_KEY);
    updateCartCount();
    window.dispatchEvent(new Event('storage'));
}


// --- FUNGSI PESANAN (ORDERS) ---

/** Mengambil daftar pesanan dari Local Storage. */
function getOrders() {
    const data = localStorage.getItem(ORDERS_KEY);
    return data ? JSON.parse(data) : [];
}


// --- INIT GLOBAL ---

// Memastikan updateCartCount dipanggil saat dokumen dimuat dan saat Local Storage berubah
document.addEventListener('DOMContentLoaded', updateCartCount);
window.addEventListener('storage', updateCartCount);

// Pastikan data produk diinisialisasi saat script pertama kali dijalankan
getProducts();