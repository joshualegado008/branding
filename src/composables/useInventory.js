// src/composables/useInventory.js
// ─────────────────────────────────────────────
// Central data store for SLU Branding Inventory
// Shared across all dashboard views
// ─────────────────────────────────────────────

import { ref, computed } from 'vue'

// ── Sample Data ───────────────────────────────
const products = ref([
  {
    id: 1,
    name: 'Tarpaulin Banner 4x8',
    sku: 'TAR-001',
    category: 'Banners',
    stock: 42,
    price: 480,
    unit: 'pcs',
    reorderAt: 10,
  },
  {
    id: 2,
    name: 'Sintra Board 3mm',
    sku: 'SIN-002',
    category: 'Boards',
    stock: 6,
    price: 320,
    unit: 'pcs',
    reorderAt: 10,
  },
  {
    id: 3,
    name: 'Vinyl Sticker Roll',
    sku: 'VIN-003',
    category: 'Stickers',
    stock: 18,
    price: 1200,
    unit: 'roll',
    reorderAt: 5,
  },
  {
    id: 4,
    name: 'Polo Shirt (White)',
    sku: 'POL-004',
    category: 'Apparel',
    stock: 3,
    price: 350,
    unit: 'pcs',
    reorderAt: 15,
  },
  {
    id: 5,
    name: 'Mug Sublimation',
    sku: 'MUG-005',
    category: 'Giveaways',
    stock: 55,
    price: 180,
    unit: 'pcs',
    reorderAt: 20,
  },
  {
    id: 6,
    name: 'ID Lace Lanyard',
    sku: 'LAN-006',
    category: 'Giveaways',
    stock: 120,
    price: 45,
    unit: 'pcs',
    reorderAt: 30,
  },
  {
    id: 7,
    name: 'Inkjet Canvas 60"',
    sku: 'CAN-007',
    category: 'Canvas',
    stock: 8,
    price: 2800,
    unit: 'roll',
    reorderAt: 3,
  },
  {
    id: 8,
    name: 'Polo Shirt (Red)',
    sku: 'POL-008',
    category: 'Apparel',
    stock: 2,
    price: 350,
    unit: 'pcs',
    reorderAt: 15,
  },
  {
    id: 9,
    name: 'Ballpen with Logo',
    sku: 'PEN-009',
    category: 'Giveaways',
    stock: 200,
    price: 28,
    unit: 'pcs',
    reorderAt: 50,
  },
  {
    id: 10,
    name: 'Foam Board 5mm',
    sku: 'FOA-010',
    category: 'Boards',
    stock: 14,
    price: 280,
    unit: 'pcs',
    reorderAt: 10,
  },
  {
    id: 11,
    name: 'Eco Bag Sublimation',
    sku: 'ECO-011',
    category: 'Giveaways',
    stock: 30,
    price: 120,
    unit: 'pcs',
    reorderAt: 15,
  },
  {
    id: 12,
    name: 'Retractable Banner 3x6',
    sku: 'RET-012',
    category: 'Banners',
    stock: 4,
    price: 1800,
    unit: 'pcs',
    reorderAt: 5,
  },
])

const categories = ref([
  { id: 1, name: 'Banners', description: 'Tarpaulin & retractable banners', color: '#B01020' },
  { id: 2, name: 'Boards', description: 'Sintra, foam, and display boards', color: '#3D2830' },
  { id: 3, name: 'Stickers', description: 'Vinyl and adhesive sticker rolls', color: '#C9A96E' },
  { id: 4, name: 'Apparel', description: 'Branded shirts, uniforms, caps', color: '#6B5257' },
  { id: 5, name: 'Giveaways', description: 'Mugs, lanyards, pens, eco bags', color: '#9A8589' },
  { id: 6, name: 'Canvas', description: 'Large format inkjet canvas rolls', color: '#B01020' },
])

const activities = ref([
  {
    id: 1,
    type: 'restock',
    product: 'ID Lace Lanyard',
    qty: 100,
    user: 'Admin',
    time: '2 mins ago',
  },
  {
    id: 2,
    type: 'dispatch',
    product: 'Tarpaulin Banner 4x8',
    qty: 5,
    user: 'Staff',
    time: '18 mins ago',
  },
  { id: 3, type: 'low', product: 'Polo Shirt (Red)', qty: 2, user: 'System', time: '1 hour ago' },
  {
    id: 4,
    type: 'restock',
    product: 'Mug Sublimation',
    qty: 30,
    user: 'Admin',
    time: '3 hours ago',
  },
  {
    id: 5,
    type: 'dispatch',
    product: 'Inkjet Canvas 60"',
    qty: 2,
    user: 'Staff',
    time: '5 hours ago',
  },
  { id: 6, type: 'new', product: 'Eco Bag Sublimation', qty: 30, user: 'Admin', time: 'Yesterday' },
  {
    id: 7,
    type: 'dispatch',
    product: 'Ballpen with Logo',
    qty: 50,
    user: 'Staff',
    time: 'Yesterday',
  },
  { id: 8, type: 'low', product: 'Sintra Board 3mm', qty: 6, user: 'System', time: '2 days ago' },
])

const users = ref([
  {
    id: 1,
    name: 'Admin User',
    username: 'admin',
    role: 'Administrator',
    status: 'Active',
    lastLogin: 'Just now',
  },
  {
    id: 2,
    name: 'Staff User',
    username: 'staff',
    role: 'Staff',
    status: 'Active',
    lastLogin: '2 hours ago',
  },
])

// ── Computed Stats ────────────────────────────
const totalProducts = computed(() => products.value.length)
const totalStock = computed(() => products.value.reduce((s, p) => s + p.stock, 0))
const totalValue = computed(() => products.value.reduce((s, p) => s + p.stock * p.price, 0))
const lowStockItems = computed(() => products.value.filter((p) => p.stock <= p.reorderAt))
const outOfStock = computed(() => products.value.filter((p) => p.stock === 0))

// ── Helpers ───────────────────────────────────
function stockStatus(product) {
  if (product.stock === 0) return { label: 'Out of Stock', cls: 'status-out' }
  if (product.stock <= product.reorderAt) return { label: 'Low Stock', cls: 'status-low' }
  return { label: 'In Stock', cls: 'status-ok' }
}

let nextId = 13

function addProduct(data) {
  products.value.unshift({ ...data, id: nextId++ })
  activities.value.unshift({
    id: Date.now(),
    type: 'new',
    product: data.name,
    qty: data.stock,
    user: 'Admin',
    time: 'Just now',
  })
}

function updateProduct(id, data) {
  const i = products.value.findIndex((p) => p.id === id)
  if (i !== -1) products.value[i] = { ...products.value[i], ...data }
}

function deleteProduct(id) {
  products.value = products.value.filter((p) => p.id !== id)
}

function addCategory(data) {
  categories.value.push({ ...data, id: Date.now() })
}

function deleteCategory(id) {
  categories.value = categories.value.filter((c) => c.id !== id)
}

// ── Export ────────────────────────────────────
export function useInventory() {
  return {
    products,
    categories,
    activities,
    users,
    totalProducts,
    totalStock,
    totalValue,
    lowStockItems,
    outOfStock,
    stockStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    deleteCategory,
  }
}
