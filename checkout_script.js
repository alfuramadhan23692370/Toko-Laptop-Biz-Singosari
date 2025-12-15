// checkout_script.js
// Fungsi ini bertanggung jawab untuk memproses data pesanan dari formulir checkout
// dan menyimpannya ke Local Storage untuk dilihat oleh Admin.

/**
 * Memproses pesanan, menghitung total, dan menyimpan data lengkap (termasuk data pelanggan)
 * ke Local Storage di bawah kunci 'adminOrders'.
 *
 * @param {Array} orderItems - Daftar item yang dipesan.
 * @param {number} orderTotal - Total biaya keseluruhan.
 * @param {Object} customerData - Data lengkap pelanggan dari formulir checkout.
 * @returns {boolean} True jika penyimpanan berhasil, False jika gagal.
 */
function placeOrder(orderItems, orderTotal, customerData = {}) { 
    // Kunci Local Storage yang harus sama dengan yang ada di manage_pemesanan.html
    const ADMIN_ORDERS_KEY = 'adminOrders';

    // 1. Validasi Dasar
    if (!orderItems || orderItems.length === 0 || orderTotal <= 0) {
        // console.error('Gagal membuat pesanan: Keranjang kosong atau total tidak valid.');
        return false;
    }

    // 2. Buat Objek Pesanan Baru
    const newOrder = {
        id: Date.now(), // ID unik berdasarkan timestamp
        items: orderItems,
        total: orderTotal,
        status: 'Pesanan Baru', // Status awal
        date: new Date().toLocaleString('id-ID'), // Tanggal dan waktu
        
        // --- DATA PELANGGAN LENGKAP DARI FORMULIR CHECKOUT ---
        // Menggunakan nilai default 'N/A' jika data tidak ada
        customerName: customerData.customerName || 'Pelanggan Anonim',
        customerEmail: customerData.customerEmail || 'anonim@email.com',
        customerPhone: customerData.customerPhone || 'N/A', 
        customerAddress: customerData.customerAddress || 'N/A', 
        notes: customerData.notes || '' 
    };

    // 3. Penyimpanan ke Local Storage
    try {
        // Ambil pesanan yang sudah ada (atau buat array kosong jika belum ada)
        let existingOrders = JSON.parse(localStorage.getItem(ADMIN_ORDERS_KEY)) || [];
        
        // Tambahkan pesanan baru
        existingOrders.push(newOrder);
        
        // Simpan kembali array yang diperbarui ke Local Storage
        localStorage.setItem(ADMIN_ORDERS_KEY, JSON.stringify(existingOrders));

        // Bersihkan keranjang belanja setelah pesanan berhasil diproses
        localStorage.removeItem('shoppingCart'); 
        
        // console.log('Pesanan berhasil disimpan di Local Storage:', newOrder);
        return true;
        
    } catch (e) {
        // console.error("Gagal menyimpan pesanan ke Local Storage Admin:", e);
        // alert("Gagal menyimpan pesanan. Terjadi kesalahan pada penyimpanan data.");
        return false;
    }
}