<template>
  <div class="inventory-page">
    <!-- Toast -->
    <Transition name="toast">
      <div class="toast" v-if="toast.show" :class="`toast-${toast.type}`">
        <svg
          v-if="toast.type === 'success'"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          width="15"
          height="15"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
        <svg
          v-else
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          width="15"
          height="15"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        {{ toast.message }}
      </div>
    </Transition>

    <!-- Header -->
    <div class="page-header">
      <div>
        <div class="page-title">Products &amp; Inventory</div>
        <div class="page-sub">Manage stock levels, pricing, and product catalog</div>
      </div>
      <div class="header-actions">
        <button class="btn-secondary" @click="openAdjustModal()">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            width="14"
            height="14"
          >
            <polyline points="17 1 21 5 17 9" />
            <path d="M3 11V9a4 4 0 0 1 4-4h14" />
            <polyline points="7 23 3 19 7 15" />
            <path d="M21 13v2a4 4 0 0 1-4 4H3" />
          </svg>
          Adjust Stock
        </button>
        <button class="btn-add" @click="openModal()">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            width="14"
            height="14"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Product
        </button>
      </div>
    </div>

    <!-- Stat Pills -->
    <div class="stat-pills">
      <div class="pill" :class="{ active: filterStatus === 'all' }" @click="filterStatus = 'all'">
        All <span class="pill-count">{{ products.length }}</span>
      </div>
      <div
        class="pill pill-ok"
        :class="{ active: filterStatus === 'ok' }"
        @click="filterStatus = 'ok'"
      >
        <span class="pill-dot dot-ok"></span>In Stock
        <span class="pill-count">{{ inStockCount }}</span>
      </div>
      <div
        class="pill pill-low"
        :class="{ active: filterStatus === 'low' }"
        @click="filterStatus = 'low'"
      >
        <span class="pill-dot dot-low"></span>Low Stock
        <span class="pill-count">{{ lowStockItems.length }}</span>
      </div>
      <div
        class="pill pill-out"
        :class="{ active: filterStatus === 'out' }"
        @click="filterStatus = 'out'"
      >
        <span class="pill-dot dot-out"></span>Out of Stock
        <span class="pill-count">{{ outOfStock.length }}</span>
      </div>
    </div>

    <!-- Toolbar -->
    <div class="toolbar">
      <div class="search-wrap">
        <svg
          class="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          width="15"
          height="15"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input class="search-input" v-model="search" placeholder="Search products, SKU..." />
        <button v-if="search" class="search-clear" @click="search = ''">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            width="12"
            height="12"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
      <select class="filter-select" v-model="filterCategory">
        <option value="">All Categories</option>
        <option v-for="c in categories" :key="c.id" :value="c.name">{{ c.name }}</option>
      </select>
      <select class="filter-select" v-model="sortBy">
        <option value="name">Sort: Name</option>
        <option value="stock-asc">Stock: Low to High</option>
        <option value="stock-desc">Stock: High to Low</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="value-desc">Value: High to Low</option>
      </select>
      <div class="view-toggle">
        <button
          :class="{ active: viewMode === 'table' }"
          @click="viewMode = 'table'"
          title="Table view"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            width="15"
            height="15"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="3" y1="15" x2="21" y2="15" />
            <line x1="9" y1="9" x2="9" y2="21" />
          </svg>
        </button>
        <button
          :class="{ active: viewMode === 'grid' }"
          @click="viewMode = 'grid'"
          title="Grid view"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            width="15"
            height="15"
          >
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Empty State -->
    <div class="empty-state" v-if="filteredProducts.length === 0">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#C9A96E"
        stroke-width="1.5"
        width="40"
        height="40"
      >
        <path
          d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
        />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
      <div class="empty-title">No products found</div>
      <div class="empty-sub">Try adjusting your filters or add a new product.</div>
    </div>

    <!-- TABLE VIEW -->
    <div class="table-wrap" v-else-if="viewMode === 'table'">
      <table class="inv-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Unit Price</th>
            <th>Total Value</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="p in filteredProducts"
            :key="p.id"
            :class="{ 'row-low': p.stock <= p.reorderAt && p.stock > 0, 'row-out': p.stock === 0 }"
          >
            <td>
              <div class="product-name-cell">
                <div class="product-avatar" :style="{ background: categoryColor(p.category) }">
                  {{ p.name.charAt(0) }}
                </div>
                <div>
                  <div class="product-name">{{ p.name }}</div>
                  <div class="product-reorder">Reorder at {{ p.reorderAt }} {{ p.unit }}</div>
                </div>
              </div>
            </td>
            <td>
              <span class="sku-badge">{{ p.sku }}</span>
            </td>
            <td>
              <span class="cat-tag">{{ p.category }}</span>
            </td>
            <td>
              <div class="stock-cell">
                <span
                  class="stock-num"
                  :class="{
                    'stock-critical': p.stock === 0,
                    'stock-warn': p.stock <= p.reorderAt && p.stock > 0,
                  }"
                  >{{ p.stock }}</span
                >
                <span class="stock-unit">{{ p.unit }}</span>
                <div class="stock-bar-wrap">
                  <div
                    class="stock-bar"
                    :class="stockBarClass(p)"
                    :style="{ width: stockBarWidth(p) }"
                  ></div>
                </div>
              </div>
            </td>
            <td class="price-cell">₱{{ p.price.toLocaleString() }}</td>
            <td class="value-cell">₱{{ (p.stock * p.price).toLocaleString() }}</td>
            <td>
              <span class="status-badge" :class="stockStatus(p).cls">{{
                stockStatus(p).label
              }}</span>
            </td>
            <td>
              <div class="action-btns">
                <button class="action-btn" title="Quick restock" @click="quickRestock(p)">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    width="13"
                    height="13"
                  >
                    <polyline points="17 1 21 5 17 9" />
                    <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                  </svg>
                </button>
                <button class="action-btn" title="Edit product" @click="openModal(p)">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    width="13"
                    height="13"
                  >
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
                <button
                  class="action-btn action-btn-danger"
                  title="Delete product"
                  @click="confirmDelete(p)"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    width="13"
                    height="13"
                  >
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- GRID VIEW -->
    <div class="product-grid" v-else>
      <div
        class="product-card"
        v-for="p in filteredProducts"
        :key="p.id"
        :class="{ 'card-low': p.stock <= p.reorderAt && p.stock > 0, 'card-out': p.stock === 0 }"
      >
        <div class="card-header">
          <div class="product-avatar lg" :style="{ background: categoryColor(p.category) }">
            {{ p.name.charAt(0) }}
          </div>
          <span class="status-badge" :class="stockStatus(p).cls">{{ stockStatus(p).label }}</span>
        </div>
        <div class="card-body">
          <div class="card-name">{{ p.name }}</div>
          <div class="card-meta">
            <span class="sku-badge">{{ p.sku }}</span>
            <span class="cat-tag">{{ p.category }}</span>
          </div>
          <div class="card-stock-row">
            <div class="card-stock-label">Stock</div>
            <div
              class="card-stock-val"
              :class="{
                'stock-critical': p.stock === 0,
                'stock-warn': p.stock <= p.reorderAt && p.stock > 0,
              }"
            >
              {{ p.stock }}<span>{{ p.unit }}</span>
            </div>
          </div>
          <div class="stock-bar-wrap card-bar">
            <div
              class="stock-bar"
              :class="stockBarClass(p)"
              :style="{ width: stockBarWidth(p) }"
            ></div>
          </div>
          <div class="card-price-row">
            <div>
              <div class="card-price-label">Unit Price</div>
              <div class="card-price-val">₱{{ p.price.toLocaleString() }}</div>
            </div>
            <div>
              <div class="card-price-label">Total Value</div>
              <div class="card-price-val">₱{{ (p.stock * p.price).toLocaleString() }}</div>
            </div>
          </div>
        </div>
        <div class="card-footer">
          <button class="card-btn" @click="quickRestock(p)">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              width="12"
              height="12"
            >
              <polyline points="17 1 21 5 17 9" />
              <path d="M3 11V9a4 4 0 0 1 4-4h14" /></svg
            >Restock
          </button>
          <button class="card-btn" @click="openModal(p)">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              width="12"
              height="12"
            >
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg
            >Edit
          </button>
          <button class="card-btn card-btn-danger" @click="confirmDelete(p)">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              width="12"
              height="12"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /></svg
            >Delete
          </button>
        </div>
      </div>
    </div>

    <!-- Summary Bar -->
    <div class="summary-bar" v-if="filteredProducts.length > 0">
      <span
        >Showing <strong>{{ filteredProducts.length }}</strong> of
        {{ products.length }} products</span
      >
      <span class="summary-sep">·</span>
      <span
        >Total Stock: <strong>{{ filteredTotalStock.toLocaleString() }} units</strong></span
      >
      <span class="summary-sep">·</span>
      <span
        >Total Value: <strong>₱{{ filteredTotalValue.toLocaleString() }}</strong></span
      >
    </div>

    <!-- ADD / EDIT MODAL -->
    <Transition name="modal-fade">
      <div class="modal-overlay" v-if="showModal" @click.self="closeModal">
        <div class="modal">
          <div class="modal-header">
            <div class="modal-title">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#B01020"
                stroke-width="2"
                width="18"
                height="18"
              >
                <path
                  d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                />
              </svg>
              {{ editingProduct ? 'Edit Product' : 'Add New Product' }}
            </div>
            <button class="modal-close" @click="closeModal">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                width="16"
                height="16"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div class="modal-body">
            <div class="form-row">
              <div class="form-field">
                <label class="form-label">Product Name <span class="req">*</span></label>
                <input
                  class="form-input"
                  v-model="form.name"
                  placeholder="e.g. Tarpaulin Banner 4x8"
                />
                <div class="form-error" v-if="errors.name">{{ errors.name }}</div>
              </div>
              <div class="form-field">
                <label class="form-label">SKU <span class="req">*</span></label>
                <input class="form-input" v-model="form.sku" placeholder="e.g. TAR-001" />
                <div class="form-error" v-if="errors.sku">{{ errors.sku }}</div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-field">
                <label class="form-label">Category <span class="req">*</span></label>
                <select class="form-input form-select" v-model="form.category">
                  <option value="">Select category...</option>
                  <option v-for="c in categories" :key="c.id" :value="c.name">{{ c.name }}</option>
                </select>
                <div class="form-error" v-if="errors.category">{{ errors.category }}</div>
              </div>
              <div class="form-field">
                <label class="form-label">Unit</label>
                <select class="form-input form-select" v-model="form.unit">
                  <option value="pcs">pcs</option>
                  <option value="roll">roll</option>
                  <option value="box">box</option>
                  <option value="set">set</option>
                  <option value="pack">pack</option>
                  <option value="sheet">sheet</option>
                  <option value="meter">meter</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-field">
                <label class="form-label">Stock Quantity <span class="req">*</span></label>
                <input
                  class="form-input"
                  type="number"
                  min="0"
                  v-model.number="form.stock"
                  placeholder="0"
                />
                <div class="form-error" v-if="errors.stock">{{ errors.stock }}</div>
              </div>
              <div class="form-field">
                <label class="form-label">Reorder Point</label>
                <input
                  class="form-input"
                  type="number"
                  min="0"
                  v-model.number="form.reorderAt"
                  placeholder="10"
                />
              </div>
            </div>
            <div class="form-field">
              <label class="form-label">Unit Price (₱) <span class="req">*</span></label>
              <input
                class="form-input"
                type="number"
                min="0"
                v-model.number="form.price"
                placeholder="0.00"
              />
              <div class="form-error" v-if="errors.price">{{ errors.price }}</div>
            </div>
            <div class="form-field" v-if="form.name && form.stock >= 0 && form.price > 0">
              <div class="form-preview">
                Preview: <strong>{{ form.stock }} {{ form.unit }}</strong> x
                <strong>₱{{ Number(form.price).toLocaleString() }}</strong> =
                <strong class="preview-val"
                  >₱{{ (form.stock * form.price).toLocaleString() }}</strong
                >
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-cancel" @click="closeModal">Cancel</button>
            <button class="btn-save" @click="saveProduct">
              {{ editingProduct ? 'Save Changes' : 'Add Product' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- STOCK ADJUSTMENT MODAL -->
    <Transition name="modal-fade">
      <div class="modal-overlay" v-if="showAdjustModal" @click.self="closeAdjustModal">
        <div class="modal modal-adjust">
          <div class="modal-header">
            <div class="modal-title">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#B01020"
                stroke-width="2"
                width="18"
                height="18"
              >
                <polyline points="17 1 21 5 17 9" />
                <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                <polyline points="7 23 3 19 7 15" />
                <path d="M21 13v2a4 4 0 0 1-4 4H3" />
              </svg>
              Stock Adjustment
            </div>
            <button class="modal-close" @click="closeAdjustModal">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                width="16"
                height="16"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div class="modal-body">
            <div class="form-field">
              <label class="form-label">Select Product <span class="req">*</span></label>
              <select class="form-input form-select" v-model="adjust.productId">
                <option value="">Choose product...</option>
                <option v-for="p in products" :key="p.id" :value="p.id">
                  {{ p.name }} ({{ p.stock }} {{ p.unit }})
                </option>
              </select>
              <div class="form-error" v-if="adjustErrors.productId">
                {{ adjustErrors.productId }}
              </div>
            </div>
            <div class="form-field">
              <label class="form-label">Adjustment Type</label>
              <div class="adjust-type-group">
                <button
                  class="adjust-type-btn"
                  :class="{ active: adjust.type === 'add' }"
                  @click="adjust.type = 'add'"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    width="13"
                    height="13"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  Add / Restock
                </button>
                <button
                  class="adjust-type-btn adjust-type-out"
                  :class="{ active: adjust.type === 'remove' }"
                  @click="adjust.type = 'remove'"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    width="13"
                    height="13"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  Dispatch / Remove
                </button>
                <button
                  class="adjust-type-btn adjust-type-set"
                  :class="{ active: adjust.type === 'set' }"
                  @click="adjust.type = 'set'"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    width="13"
                    height="13"
                  >
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  Set Exact
                </button>
              </div>
            </div>
            <div class="form-row">
              <div class="form-field">
                <label class="form-label">Quantity <span class="req">*</span></label>
                <input
                  class="form-input"
                  type="number"
                  min="0"
                  v-model.number="adjust.qty"
                  placeholder="0"
                />
                <div class="form-error" v-if="adjustErrors.qty">{{ adjustErrors.qty }}</div>
              </div>
              <div class="form-field" v-if="adjustProduct">
                <label class="form-label">Result Preview</label>
                <div
                  class="adjust-preview"
                  :class="{
                    'preview-warn': adjustResult <= adjustProduct.reorderAt,
                    'preview-ok': adjustResult > adjustProduct.reorderAt,
                  }"
                >
                  {{ adjustProduct.stock }} &rarr; <strong>{{ Math.max(0, adjustResult) }}</strong>
                  {{ adjustProduct.unit }}
                </div>
              </div>
            </div>
            <div class="form-field">
              <label class="form-label">Note / Reason</label>
              <input
                class="form-input"
                v-model="adjust.note"
                placeholder="e.g. Client dispatch, received delivery..."
              />
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-cancel" @click="closeAdjustModal">Cancel</button>
            <button class="btn-save" @click="applyAdjustment">Apply Adjustment</button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- DELETE CONFIRM MODAL -->
    <Transition name="modal-fade">
      <div class="modal-overlay" v-if="deleteTarget" @click.self="deleteTarget = null">
        <div class="modal modal-sm">
          <div class="modal-header">
            <div class="modal-title delete-title">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#B01020"
                stroke-width="2"
                width="18"
                height="18"
              >
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              </svg>
              Delete Product
            </div>
            <button class="modal-close" @click="deleteTarget = null">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                width="16"
                height="16"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div class="modal-body">
            <p class="delete-msg">
              Are you sure you want to delete
              <strong>{{ deleteTarget ? deleteTarget.name : '' }}</strong
              >? This action cannot be undone.
            </p>
          </div>
          <div class="modal-footer">
            <button class="btn-cancel" @click="deleteTarget = null">Cancel</button>
            <button class="btn-delete" @click="doDelete">Delete Product</button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- QUICK RESTOCK MODAL -->
    <Transition name="modal-fade">
      <div class="modal-overlay" v-if="restockTarget" @click.self="restockTarget = null">
        <div class="modal modal-sm">
          <div class="modal-header">
            <div class="modal-title">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#B01020"
                stroke-width="2"
                width="18"
                height="18"
              >
                <polyline points="17 1 21 5 17 9" />
                <path d="M3 11V9a4 4 0 0 1 4-4h14" />
              </svg>
              Quick Restock
            </div>
            <button class="modal-close" @click="restockTarget = null">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                width="16"
                height="16"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div class="modal-body">
            <p class="restock-product-name">{{ restockTarget ? restockTarget.name : '' }}</p>
            <p class="restock-current">
              Current stock:
              <strong
                >{{ restockTarget ? restockTarget.stock : 0 }}
                {{ restockTarget ? restockTarget.unit : '' }}</strong
              >
            </p>
            <div class="form-field">
              <label class="form-label">Add Quantity <span class="req">*</span></label>
              <input
                class="form-input"
                type="number"
                min="1"
                v-model.number="restockQty"
                placeholder="e.g. 50"
                ref="restockInput"
              />
            </div>
            <div class="restock-preview" v-if="restockQty > 0 && restockTarget">
              New stock:
              <strong>{{ restockTarget.stock + restockQty }} {{ restockTarget.unit }}</strong>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-cancel" @click="restockTarget = null">Cancel</button>
            <button class="btn-save" @click="doRestock">Confirm Restock</button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import { useInventory } from '../composables/useInventory.js'

const { products, categories, activities, stockStatus, addProduct, updateProduct, deleteProduct } =
  useInventory()

const search = ref('')
const filterStatus = ref('all')
const filterCategory = ref('')
const sortBy = ref('name')
const viewMode = ref('table')

const showModal = ref(false)
const editingProduct = ref(null)
const form = ref(emptyForm())
const errors = ref({})

const showAdjustModal = ref(false)
const adjust = ref({ productId: '', type: 'add', qty: 0, note: '' })
const adjustErrors = ref({})

const deleteTarget = ref(null)
const restockTarget = ref(null)
const restockQty = ref(0)
const restockInput = ref(null)
const toast = ref({ show: false, type: 'success', message: '' })
let toastTimer = null

function emptyForm() {
  return { name: '', sku: '', category: '', unit: 'pcs', stock: 0, reorderAt: 10, price: 0 }
}

function showToast(message, type = 'success') {
  clearTimeout(toastTimer)
  toast.value = { show: true, type, message }
  toastTimer = setTimeout(() => {
    toast.value.show = false
  }, 3000)
}

function categoryColor(categoryName) {
  const c = categories.value.find((x) => x.name === categoryName)
  return c ? c.color : '#6B5257'
}

function stockBarWidth(p) {
  if (p.stock === 0) return '0%'
  const max = Math.max(p.stock, p.reorderAt * 3, 50)
  return Math.min(100, (p.stock / max) * 100) + '%'
}

function stockBarClass(p) {
  if (p.stock === 0) return 'bar-out'
  if (p.stock <= p.reorderAt) return 'bar-low'
  return 'bar-ok'
}

const inStockCount = computed(() => products.value.filter((p) => p.stock > p.reorderAt).length)
const lowStockItems = computed(() =>
  products.value.filter((p) => p.stock <= p.reorderAt && p.stock > 0),
)
const outOfStock = computed(() => products.value.filter((p) => p.stock === 0))

const filteredProducts = computed(() => {
  let list = [...products.value]
  if (filterStatus.value === 'ok') list = list.filter((p) => p.stock > p.reorderAt)
  else if (filterStatus.value === 'low')
    list = list.filter((p) => p.stock <= p.reorderAt && p.stock > 0)
  else if (filterStatus.value === 'out') list = list.filter((p) => p.stock === 0)
  if (filterCategory.value) list = list.filter((p) => p.category === filterCategory.value)
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    )
  }
  list.sort((a, b) => {
    if (sortBy.value === 'name') return a.name.localeCompare(b.name)
    if (sortBy.value === 'stock-asc') return a.stock - b.stock
    if (sortBy.value === 'stock-desc') return b.stock - a.stock
    if (sortBy.value === 'price-asc') return a.price - b.price
    if (sortBy.value === 'price-desc') return b.price - a.price
    if (sortBy.value === 'value-desc') return b.stock * b.price - a.stock * a.price
    return 0
  })
  return list
})

const filteredTotalStock = computed(() => filteredProducts.value.reduce((s, p) => s + p.stock, 0))
const filteredTotalValue = computed(() =>
  filteredProducts.value.reduce((s, p) => s + p.stock * p.price, 0),
)
const adjustProduct = computed(
  () => products.value.find((p) => p.id === adjust.value.productId) || null,
)
const adjustResult = computed(() => {
  if (!adjustProduct.value) return 0
  const q = adjust.value.qty || 0
  if (adjust.value.type === 'add') return adjustProduct.value.stock + q
  if (adjust.value.type === 'remove') return adjustProduct.value.stock - q
  if (adjust.value.type === 'set') return q
  return adjustProduct.value.stock
})

function openModal(product = null) {
  editingProduct.value = product
  form.value = product ? { ...product } : emptyForm()
  errors.value = {}
  showModal.value = true
}
function closeModal() {
  showModal.value = false
  editingProduct.value = null
  errors.value = {}
}

function validateForm() {
  const e = {}
  if (!form.value.name.trim()) e.name = 'Product name is required'
  if (!form.value.sku.trim()) e.sku = 'SKU is required'
  if (!form.value.category) e.category = 'Category is required'
  if (form.value.stock < 0) e.stock = 'Stock cannot be negative'
  if (form.value.price <= 0) e.price = 'Price must be greater than 0'
  errors.value = e
  return Object.keys(e).length === 0
}

function saveProduct() {
  if (!validateForm()) return
  if (editingProduct.value) {
    updateProduct(editingProduct.value.id, { ...form.value })
    showToast(`${form.value.name} updated successfully`)
  } else {
    addProduct({ ...form.value })
    showToast(`${form.value.name} added to inventory`)
  }
  closeModal()
}

function openAdjustModal() {
  adjust.value = { productId: '', type: 'add', qty: 0, note: '' }
  adjustErrors.value = {}
  showAdjustModal.value = true
}
function closeAdjustModal() {
  showAdjustModal.value = false
  adjustErrors.value = {}
}

function applyAdjustment() {
  const e = {}
  if (!adjust.value.productId) e.productId = 'Please select a product'
  if (!adjust.value.qty || adjust.value.qty <= 0) e.qty = 'Quantity must be greater than 0'
  adjustErrors.value = e
  if (Object.keys(e).length > 0) return
  const p = adjustProduct.value
  const newStock = Math.max(0, adjustResult.value)
  updateProduct(p.id, { stock: newStock })
  const typeLabel =
    adjust.value.type === 'add' ? 'restock' : adjust.value.type === 'remove' ? 'dispatch' : 'set'
  logActivity(typeLabel, p.name, adjust.value.qty)
  showToast(`Stock adjusted: ${p.name} to ${newStock} ${p.unit}`)
  closeAdjustModal()
}

function confirmDelete(product) {
  deleteTarget.value = product
}
function doDelete() {
  const name = deleteTarget.value.name
  deleteProduct(deleteTarget.value.id)
  deleteTarget.value = null
  showToast(`${name} removed from inventory`, 'error')
}

function quickRestock(product) {
  restockTarget.value = product
  restockQty.value = 0
  nextTick(() => {
    if (restockInput.value) restockInput.value.focus()
  })
}
function doRestock() {
  if (!restockQty.value || restockQty.value <= 0) return
  const p = restockTarget.value
  updateProduct(p.id, { stock: p.stock + restockQty.value })
  logActivity('restock', p.name, restockQty.value)
  showToast(`Restocked ${p.name}: +${restockQty.value} ${p.unit}`)
  restockTarget.value = null
  restockQty.value = 0
}

function logActivity(type, productName, qty) {
  activities.value.unshift({
    id: Date.now(),
    type,
    product: productName,
    qty,
    user: 'Admin',
    time: 'Just now',
  })
}
</script>

<style scoped>
.inventory-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-bottom: 32px;
}

.toast {
  position: fixed;
  top: 20px;
  right: 24px;
  z-index: 9999;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 10px;
  font-size: 13.5px;
  font-family: 'Outfit', sans-serif;
  font-weight: 500;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}
.toast-success {
  background: #1a3a2a;
  color: #6ee7a0;
  border: 1px solid #2a5a3a;
}
.toast-error {
  background: #3a1a1a;
  color: #f87171;
  border: 1px solid #5a2a2a;
}
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.page-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 26px;
  font-weight: 600;
  color: #1a1016;
}
.page-sub {
  font-size: 13px;
  color: #9a8589;
  margin-top: 2px;
}
.header-actions {
  display: flex;
  gap: 10px;
}

.btn-add {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #b01020;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 9px 16px;
  font-size: 13px;
  font-family: 'Outfit', sans-serif;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-add:hover {
  background: #7a0a17;
}
.btn-secondary {
  display: flex;
  align-items: center;
  gap: 6px;
  background: white;
  color: #3d2830;
  border: 1.5px solid #ede3e5;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 13px;
  font-family: 'Outfit', sans-serif;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-secondary:hover {
  border-color: #b01020;
  color: #b01020;
}

.stat-pills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.pill {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-family: 'Outfit', sans-serif;
  font-weight: 500;
  background: white;
  border: 1.5px solid #ede3e5;
  color: #6b5257;
  cursor: pointer;
  transition: all 0.2s;
}
.pill:hover {
  border-color: #b01020;
  color: #b01020;
}
.pill.active {
  background: #b01020;
  border-color: #b01020;
  color: white;
}
.pill-count {
  font-size: 11px;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  padding: 1px 6px;
}
.pill.active .pill-count {
  background: rgba(255, 255, 255, 0.25);
}
.pill-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}
.dot-ok {
  background: #22c55e;
}
.dot-low {
  background: #f59e0b;
}
.dot-out {
  background: #ef4444;
}

.toolbar {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
}
.search-wrap {
  position: relative;
  flex: 1;
  min-width: 200px;
}
.search-icon {
  position: absolute;
  left: 11px;
  top: 50%;
  transform: translateY(-50%);
  color: #9a8589;
  pointer-events: none;
}
.search-input {
  width: 100%;
  padding: 9px 32px 9px 34px;
  border: 1.5px solid #ede3e5;
  border-radius: 8px;
  font-size: 13px;
  font-family: 'Outfit', sans-serif;
  color: #1a1016;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s;
}
.search-input:focus {
  border-color: #b01020;
}
.search-clear {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: #9a8589;
  display: flex;
  align-items: center;
}
.filter-select {
  padding: 9px 12px;
  border: 1.5px solid #ede3e5;
  border-radius: 8px;
  font-size: 13px;
  font-family: 'Outfit', sans-serif;
  color: #1a1016;
  background: white;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s;
}
.filter-select:focus {
  border-color: #b01020;
}
.view-toggle {
  display: flex;
  border: 1.5px solid #ede3e5;
  border-radius: 8px;
  overflow: hidden;
}
.view-toggle button {
  padding: 8px 11px;
  border: none;
  background: white;
  color: #9a8589;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: all 0.2s;
}
.view-toggle button:first-child {
  border-right: 1.5px solid #ede3e5;
}
.view-toggle button.active {
  background: #b01020;
  color: white;
}
.view-toggle button:hover:not(.active) {
  background: #fdf0f1;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 60px 20px;
  text-align: center;
}
.empty-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  font-weight: 600;
  color: #1a1016;
}
.empty-sub {
  font-size: 13px;
  color: #9a8589;
}

.table-wrap {
  background: white;
  border-radius: 14px;
  border: 1.5px solid #ede3e5;
  overflow: hidden;
}
.inv-table {
  width: 100%;
  border-collapse: collapse;
  font-family: 'Outfit', sans-serif;
}
.inv-table thead tr {
  background: #fdf0f1;
  border-bottom: 1.5px solid #ede3e5;
}
.inv-table th {
  padding: 11px 14px;
  font-size: 11.5px;
  font-weight: 600;
  color: #6b5257;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  text-align: left;
  white-space: nowrap;
}
.inv-table tbody tr {
  border-bottom: 1px solid #f5ecee;
  transition: background 0.15s;
}
.inv-table tbody tr:last-child {
  border-bottom: none;
}
.inv-table tbody tr:hover {
  background: #fdf8f8;
}
.inv-table tbody tr.row-low {
  background: #fffbf0;
}
.inv-table tbody tr.row-out {
  background: #fff5f5;
}
.inv-table td {
  padding: 12px 14px;
  font-size: 13px;
  color: #1a1016;
  vertical-align: middle;
}

.product-name-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}
.product-avatar {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Cormorant Garamond', serif;
  font-size: 15px;
  font-weight: 700;
  color: white;
  flex-shrink: 0;
}
.product-avatar.lg {
  width: 42px;
  height: 42px;
  font-size: 18px;
  border-radius: 11px;
}
.product-name {
  font-weight: 500;
  font-size: 13.5px;
}
.product-reorder {
  font-size: 11px;
  color: #9a8589;
  margin-top: 1px;
}
.sku-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 5px;
  background: #f5ecee;
  color: #6b5257;
  font-size: 11.5px;
  font-weight: 600;
  font-family: monospace;
  letter-spacing: 0.03em;
}
.cat-tag {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 6px;
  background: #f0e5e7;
  color: #3d2830;
  font-size: 12px;
  font-weight: 500;
}

.stock-cell {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.stock-num {
  font-weight: 600;
  font-size: 14px;
}
.stock-unit {
  font-size: 11.5px;
  color: #9a8589;
}
.stock-critical {
  color: #ef4444;
}
.stock-warn {
  color: #f59e0b;
}
.stock-bar-wrap {
  width: 60px;
  height: 4px;
  background: #f0e5e7;
  border-radius: 2px;
  overflow: hidden;
}
.stock-bar {
  height: 100%;
  border-radius: 2px;
  transition: width 0.4s;
}
.bar-ok {
  background: #22c55e;
}
.bar-low {
  background: #f59e0b;
}
.bar-out {
  background: #ef4444;
}

.price-cell {
  color: #3d2830;
  font-weight: 500;
}
.value-cell {
  color: #b01020;
  font-weight: 600;
}
.status-badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 6px;
  font-size: 11.5px;
  font-weight: 600;
  white-space: nowrap;
}
.status-ok {
  background: #dcfce7;
  color: #15803d;
}
.status-low {
  background: #fef3c7;
  color: #92400e;
}
.status-out {
  background: #fee2e2;
  color: #b91c1c;
}

.action-btns {
  display: flex;
  gap: 5px;
}
.action-btn {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  border: 1.5px solid #ede3e5;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #6b5257;
  transition: all 0.2s;
}
.action-btn:hover {
  border-color: #b01020;
  color: #b01020;
  background: #fdf0f1;
}
.action-btn-danger:hover {
  border-color: #ef4444;
  color: #ef4444;
  background: #fff5f5;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}
.product-card {
  background: white;
  border-radius: 14px;
  border: 1.5px solid #ede3e5;
  overflow: hidden;
  transition:
    box-shadow 0.2s,
    border-color 0.2s;
  display: flex;
  flex-direction: column;
}
.product-card:hover {
  box-shadow: 0 4px 16px rgba(176, 16, 32, 0.1);
  border-color: #d4b8bc;
}
.product-card.card-low {
  border-color: #fcd34d;
}
.product-card.card-out {
  border-color: #fca5a5;
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 14px 0;
}
.card-body {
  padding: 12px 14px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.card-name {
  font-family: 'Outfit', sans-serif;
  font-weight: 600;
  font-size: 14px;
  color: #1a1016;
  line-height: 1.3;
}
.card-meta {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.card-stock-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.card-stock-label {
  font-size: 11.5px;
  color: #9a8589;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.card-stock-val {
  font-size: 16px;
  font-weight: 700;
  color: #1a1016;
}
.card-stock-val span {
  font-size: 11.5px;
  font-weight: 400;
  color: #9a8589;
  margin-left: 3px;
}
.card-bar {
  width: 100%;
  margin-top: 2px;
}
.card-price-row {
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
}
.card-price-label {
  font-size: 11px;
  color: #9a8589;
  margin-bottom: 2px;
}
.card-price-val {
  font-size: 13.5px;
  font-weight: 600;
  color: #3d2830;
}
.card-footer {
  display: flex;
  border-top: 1.5px solid #f5ecee;
}
.card-btn {
  flex: 1;
  padding: 9px 4px;
  border: none;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 12px;
  font-family: 'Outfit', sans-serif;
  font-weight: 500;
  color: #6b5257;
  cursor: pointer;
  transition: background 0.15s;
}
.card-btn:not(:last-child) {
  border-right: 1.5px solid #f5ecee;
}
.card-btn:hover {
  background: #fdf0f1;
  color: #b01020;
}
.card-btn-danger:hover {
  background: #fff5f5;
  color: #ef4444;
}

.summary-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  color: #9a8589;
  font-family: 'Outfit', sans-serif;
  padding: 4px 2px;
}
.summary-sep {
  color: #d4b8bc;
}
.summary-bar strong {
  color: #3d2830;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(26, 16, 22, 0.75);
  backdrop-filter: blur(2px);
}
.modal {
  background: white;
  border-radius: 18px;
  width: 100%;
  max-width: 560px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.2);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.modal-adjust {
  max-width: 520px;
}
.modal-sm {
  max-width: 420px;
}
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 22px 0;
}
.modal-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Cormorant Garamond', serif;
  font-size: 20px;
  font-weight: 600;
  color: #1a1016;
}
.delete-title {
  color: #b01020;
}
.modal-close {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1.5px solid #ede3e5;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #6b5257;
  transition: all 0.2s;
  flex-shrink: 0;
}
.modal-close:hover {
  border-color: #b01020;
  color: #b01020;
}
.modal-body {
  padding: 20px 22px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 16px 22px;
  border-top: 1.5px solid #f5ecee;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.form-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.form-label {
  font-size: 12px;
  font-weight: 600;
  color: #6b5257;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.req {
  color: #b01020;
}
.form-input {
  padding: 9px 12px;
  border: 1.5px solid #ede3e5;
  border-radius: 9px;
  font-size: 13.5px;
  font-family: 'Outfit', sans-serif;
  color: #1a1016;
  outline: none;
  transition: border-color 0.2s;
  background: white;
}
.form-input:focus {
  border-color: #b01020;
  box-shadow: 0 0 0 3px rgba(176, 16, 32, 0.08);
}
.form-select {
  cursor: pointer;
}
.form-error {
  font-size: 11.5px;
  color: #b01020;
  margin-top: 2px;
}
.form-preview {
  padding: 10px 14px;
  background: #fdf0f1;
  border-radius: 9px;
  font-size: 13px;
  color: #6b5257;
  font-family: 'Outfit', sans-serif;
  border: 1px dashed #d4b8bc;
}
.preview-val {
  color: #b01020;
}

.adjust-type-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.adjust-type-btn {
  flex: 1;
  min-width: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 8px 10px;
  border: 1.5px solid #ede3e5;
  border-radius: 8px;
  background: white;
  font-size: 12.5px;
  font-family: 'Outfit', sans-serif;
  font-weight: 500;
  color: #6b5257;
  cursor: pointer;
  transition: all 0.2s;
}
.adjust-type-btn.active {
  background: #b01020;
  border-color: #b01020;
  color: white;
}
.adjust-type-out.active {
  background: #f59e0b;
  border-color: #f59e0b;
  color: white;
}
.adjust-type-set.active {
  background: #3b82f6;
  border-color: #3b82f6;
  color: white;
}
.adjust-preview {
  padding: 9px 12px;
  border-radius: 9px;
  font-size: 14px;
  font-family: 'Outfit', sans-serif;
  font-weight: 500;
  border: 1.5px solid #ede3e5;
  display: flex;
  align-items: center;
}
.preview-ok {
  border-color: #22c55e;
  background: #f0fdf4;
  color: #15803d;
}
.preview-warn {
  border-color: #f59e0b;
  background: #fffbeb;
  color: #92400e;
}

.delete-msg {
  font-size: 14px;
  color: #3d2830;
  line-height: 1.6;
  margin: 0;
}
.restock-product-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: 18px;
  font-weight: 600;
  color: #1a1016;
  margin: 0 0 4px;
}
.restock-current {
  font-size: 13px;
  color: #9a8589;
  margin: 0 0 4px;
}
.restock-preview {
  padding: 10px 14px;
  background: #f0fdf4;
  border-radius: 9px;
  font-size: 13px;
  color: #15803d;
  border: 1px dashed #86efac;
}

.btn-cancel {
  padding: 9px 18px;
  border: 1.5px solid #ede3e5;
  border-radius: 9px;
  background: white;
  font-size: 13px;
  font-family: 'Outfit', sans-serif;
  color: #6b5257;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}
.btn-cancel:hover {
  border-color: #b01020;
  color: #b01020;
}
.btn-save {
  padding: 9px 20px;
  border: none;
  border-radius: 9px;
  background: #b01020;
  color: white;
  font-size: 13px;
  font-family: 'Outfit', sans-serif;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-save:hover {
  background: #7a0a17;
}
.btn-delete {
  padding: 9px 20px;
  border: none;
  border-radius: 9px;
  background: #ef4444;
  color: white;
  font-size: 13px;
  font-family: 'Outfit', sans-serif;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-delete:hover {
  background: #b91c1c;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .form-row {
    grid-template-columns: 1fr;
  }
  .toolbar {
    flex-direction: column;
  }
  .search-wrap {
    width: 100%;
  }
}
</style>
