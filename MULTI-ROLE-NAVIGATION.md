# 🎭 Multi-Role Navigation System

## Overview

Sistem navigasi sekarang mendukung **2 role berbeda**: **Admin** dan **Seller**, dengan menu yang berbeda untuk masing-masing role.

---

## 📋 Role Detection

Sistem secara otomatis mendeteksi role berdasarkan **URL path**:

- **Seller**: Jika URL mengandung `/seller/` atau dimulai dengan `/seller`
- **Admin**: URL lainnya (default)

```javascript
function getUserRole() {
  const path = window.location.pathname;
  if (path.includes("/seller/") || path.startsWith("/seller")) {
    return "seller";
  }
  return "admin";
}
```

---

## 📂 Struktur Menu

### 🔧 Admin Menu (Full Access)

```
📁 Dashboard                → app-ecommerce-dashboard.html
📁 Manage Product
   ├─ Product List          → app-ecommerce-product-list.html
   ├─ Add Product           → app-ecommerce-product-add.html
   └─ Category List         → app-ecommerce-category-list.html
📁 Manage Store
   ├─ List Store            → app-user-list.html
   └─ List Transaction      → app-ecommerce-order-list.html
📁 Manage Wallet
   ├─ Store Wallet          → app-wallet-list.html
   └─ Withdrawal            → app-wallet-withdrawal.html
📁 Manage Users             → app-user-list.html
📁 Manage Reviews           → app-ecommerce-manage-reviews.html
📁 Settings                 → app-ecommerce-settings-detail.html
```

### 🛒 Seller Menu (Limited Access)

```
📁 Dashboard                → /seller/dashboard.html
📁 Manage Product
   ├─ Product List          → /seller/product-list.html
   └─ Add Product           → /seller/product-add.html
📁 Manage Store
   ├─ My Store              → /seller/my-store.html
   └─ List Transaction      → /seller/transactions.html
📁 Manage Wallet
   └─ My Wallet             → /seller/wallet.html
```

---

## 🚀 File Structure

### Admin Pages (Root Directory)

```
sneat-bootstrap-html-admin-template/
├── app-ecommerce-dashboard.html
├── app-ecommerce-product-list.html
├── app-ecommerce-product-add.html
├── app-ecommerce-category-list.html
├── app-ecommerce-order-list.html
├── app-user-list.html
├── app-wallet-list.html
├── app-wallet-withdrawal.html
├── app-ecommerce-manage-reviews.html
├── app-ecommerce-settings-detail.html
└── nav.js
```

### Seller Pages (/seller directory)

```
seller/
├── dashboard.html          ✅ Created
├── product-list.html       (Create this)
├── product-add.html        (Create this)
├── my-store.html           (Create this)
├── transactions.html       (Create this)
└── wallet.html             (Create this)
```

---

## 📝 Cara Menambah/Edit Menu

### Edit Admin Menu

Di `nav.js`, edit array `adminMenuItems`:

```javascript
const adminMenuItems = [
  {
    label: "New Menu",
    icon: "bx bx-star",
    href: "new-page.html",
  },
  // atau dengan submenu
  {
    label: "Parent Menu",
    icon: "bx bx-folder",
    children: [
      { label: "Submenu 1", href: "submenu-1.html" },
      { label: "Submenu 2", href: "submenu-2.html" },
    ],
  },
];
```

### Edit Seller Menu

Di `nav.js`, edit array `sellerMenuItems`:

```javascript
const sellerMenuItems = [
  {
    label: "New Menu",
    icon: "bx bx-star",
    href: "/seller/new-page.html",
  },
];
```

**PENTING:** URL untuk seller HARUS dimulai dengan `/seller/` agar role detection bekerja!

---

## 🧪 Testing Multi-Role Navigation

### Test Admin Navigation

1. Buka halaman admin: `http://127.0.0.1:5502/app-ecommerce-dashboard.html`
2. Check menu - seharusnya menampilkan **semua 7 menu items**
3. Klik submenu untuk verify navigation

### Test Seller Navigation

1. Buka halaman seller: `http://127.0.0.1:5502/seller/dashboard.html`
2. Check menu - seharusnya menampilkan **4 menu items** (Dashboard, Manage Product, Manage Store, Manage Wallet)
3. Submenu berbeda dari admin (My Store, My Wallet, dll)

### Test Role Switching

1. Buka admin page → check sidebar (admin menu)
2. Navigate ke `/seller/dashboard.html` → sidebar otomatis berubah ke seller menu
3. Kembali ke admin page → sidebar kembali ke admin menu

---

## 🎨 Boxicons Reference

Icons yang digunakan (dari Boxicons):

- `bx-home-smile` - Dashboard
- `bx-package` - Products
- `bx-store` - Store
- `bx-wallet` - Wallet
- `bx-user` - Users
- `bx-star` - Reviews
- `bx-cog` - Settings

**More icons:** https://boxicons.com/

---

## 🔧 Customization Tips

### Ganti Brand Name

Edit di `nav.js`:

```javascript
const brandConfig = {
  name: "Your Brand",
  href: "/",
  logoSvg: "...",
};
```

### Tambah Role Baru (misal: Manager)

1. Tambah kondisi di `getUserRole()`:

```javascript
function getUserRole() {
  const path = window.location.pathname;
  if (path.includes("/seller/")) return "seller";
  if (path.includes("/manager/")) return "manager";
  return "admin";
}
```

2. Buat menu config:

```javascript
const managerMenuItems = [...];
```

3. Tambah kondisi di switch:

```javascript
if (currentRole === "seller") {
  menuItems = sellerMenuItems;
} else if (currentRole === "manager") {
  menuItems = managerMenuItems;
} else {
  menuItems = adminMenuItems;
}
```

---

## ⚠️ Important Notes

1. **Seller pages HARUS di folder `/seller/`** untuk role detection
2. **URL path konsisten** - gunakan `/seller/` prefix untuk semua seller pages
3. **Duplicate links** - hindari link yang sama di admin dan seller menu
4. **Active state** - single menu mendapat prioritas lebih tinggi daripada submenu untuk link yang sama

---

## 🐛 Troubleshooting

### Menu tidak berubah saat pindah role

- **Check:** Apakah URL sudah benar? (/seller/ untuk seller)
- **Fix:** Refresh browser dengan Ctrl + F5

### Menu seller tidak muncul

- **Check:** Console untuk error
- **Fix:** Pastikan `nav.js` sudah dimuat dengan benar

### Active menu tidak tepat

- **Check:** Apakah ada link duplicate?
- **Fix:** Review `adminMenuItems` dan `sellerMenuItems` untuk link yang sama

---

## 📦 Next Steps

1. ✅ Admin navigation - **Working**
2. ✅ Seller navigation - **Working**
3. ⬜ Buat halaman seller lainnya:
   - `/seller/product-list.html`
   - `/seller/product-add.html`
   - `/seller/my-store.html`
   - `/seller/transactions.html`
   - `/seller/wallet.html`
4. ⬜ Test navigation di semua halaman
5. ⬜ Customize brand dan colors sesuai kebutuhan

---

**Last Updated:** 2026-02-17 22:57  
**Version:** 2.0 - Multi-Role System
