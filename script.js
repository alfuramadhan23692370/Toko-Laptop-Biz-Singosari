// script.js (Backend Node.js - Membutuhkan 'axios': npm install axios)
const axios = require('axios');

// --- PENTING: Konfigurasi Kunci & Lingkungan ---

// Ganti placeholder dengan Server Key Midtrans Anda yang sebenarnya.
// DISARANKAN KERAS: Gunakan Environment Variable (misalnya, process.env.MIDTRANS_SERVER_KEY)
const MIDTRANS_SERVER_KEY = 'YOUR_MIDTRANS_SERVER_KEY'; 

// --- SOLUSI UTAMA ERROR 404: Definisi URL Penuh yang Jelas ---
// Gunakan URL LENGKAP SEKALI SAJA untuk menghindari masalah penambahan/penggabungan string.
const MIDTRANS_FULL_TRANSACTION_URL = 'https://api.sandbox.midtrans.com/v2/transactions';


// --- Fungsi untuk Membuat Token Transaksi Snap ---

async function createTransactionToken(orderData) {
    
    // 1. Persiapan Kunci Otorisasi (Solusi Error 401)
    const authString = MIDTRANS_SERVER_KEY + ':';
    const base64Key = Buffer.from(authString).toString('base64');

    const headers = {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Basic ${base64Key}` 
    };

    // 2. Data yang Dikirim ke Midtrans (Body Request)
    const requestBody = {
        transaction_details: {
            order_id: orderData.order_id,
            gross_amount: orderData.gross_amount,
        },
        credit_card: {
            secure: true
        },
        customer_details: {
            first_name: orderData.customer_name,
            email: orderData.customer_email,
            phone: orderData.customer_phone,
        },
        item_details: orderData.items 
    };

    try {
        console.log(`\n-- Mengirim Request ke ${MIDTRANS_FULL_TRANSACTION_URL} --`);
        
        // 3. Panggilan API menggunakan URL tunggal yang sudah diverifikasi
        const response = await axios.post(
            MIDTRANS_FULL_TRANSACTION_URL,
            requestBody,
            { headers: headers }
        );

        console.log("Transaksi Berhasil Dibuat. Status:", response.status);
        
        return response.data;

    } catch (error) {
        console.error("--- ERROR MEMBUAT TRANSAKSI MIDTRANS ---");
        
        if (error.response) {
            console.error(`HTTP Status: ${error.response.status}`);
            console.error(`Pesan Error Midtrans:`, error.response.data);
            
            if (error.response.status === 404) {
                 console.error("=> SOLUSI 404: URL yang dipanggil terlihat benar. Masalah mungkin ada di konfigurasi akun atau koneksi jaringan.");
            } else if (error.response.status === 400) {
                 // 400 Bad Request berarti format data transaksi (order_id, amount, dll) salah
                 console.error("=> SOLUSI 400: Periksa format data transaksi Anda (order_id, gross_amount, customer_details, dll).");
            }
        } else {
            console.error(`Kesalahan Jaringan:`, error.message);
        }
        return null;
    }
}

// --- Contoh Penggunaan ---

const sampleOrder = {
    // Pastikan order_id unik setiap kali pengujian, atau gunakan Date.now()
    order_id: `ORDER-${Date.now()}`, 
    gross_amount: 55000,
    customer_name: "Budi Santoso",
    customer_email: "budi.santoso@contoh.com",
    customer_phone: "081234567890",
    items: [
        { id: "p1", price: 50000, quantity: 1, name: "Paket Premium" },
        { id: "tax", price: 5000, quantity: 1, name: "Pajak Layanan" }
    ]
};

createTransactionToken(sampleOrder)
    .then(result => {
        if (result && result.token) {
            console.log("\n✅ Transaksi Midtrans Berhasil!");
            console.log("Token Snap:", result.token);
            console.log("Redirect URL:", result.redirect_url);
            console.log("\nLangkah Berikutnya: Kirim token ini ke frontend untuk memunculkan pop-up pembayaran.");
        } else {
            console.log("\n❌ Transaksi Gagal.");
        }
    });