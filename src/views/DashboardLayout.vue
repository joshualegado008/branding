<template>
  <div class="dashboard-root">
    <!-- ══ SIDEBAR ══ -->
    <aside class="sidebar" :class="{ collapsed: sidebarCollapsed }">
      <!-- Brand -->
      <div class="sidebar-brand">
        <div class="sidebar-logo-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8">
            <rect x="2" y="3" width="20" height="4" rx="1" />
            <rect x="2" y="10" width="12" height="4" rx="1" />
            <rect x="2" y="17" width="16" height="4" rx="1" />
          </svg>
        </div>
        <Transition name="label">
          <div class="sidebar-brand-text" v-show="!sidebarCollapsed">
            <span class="sidebar-brand-name">SLU Branding</span>
            <span class="sidebar-brand-sub">Inventory System</span>
          </div>
        </Transition>
      </div>

      <!-- Nav -->
      <nav class="sidebar-nav">
        <div class="nav-section-label" v-show="!sidebarCollapsed">Main</div>

        <router-link
          v-for="item in mainNav"
          :key="item.to"
          :to="item.to"
          class="nav-item"
          :class="{ active: $route.path === item.to }"
          :title="sidebarCollapsed ? item.label : ''"
        >
          <span class="nav-icon" v-html="item.icon"></span>
          <Transition name="label">
            <span class="nav-label" v-show="!sidebarCollapsed">{{ item.label }}</span>
          </Transition>
          <Transition name="label">
            <span class="nav-badge" v-if="item.badge && !sidebarCollapsed">{{ item.badge }}</span>
          </Transition>
        </router-link>

        <div class="nav-divider"></div>
        <div class="nav-section-label" v-show="!sidebarCollapsed">System</div>

        <router-link
          v-for="item in systemNav"
          :key="item.to"
          :to="item.to"
          class="nav-item"
          :class="{ active: $route.path === item.to }"
          :title="sidebarCollapsed ? item.label : ''"
        >
          <span class="nav-icon" v-html="item.icon"></span>
          <Transition name="label">
            <span class="nav-label" v-show="!sidebarCollapsed">{{ item.label }}</span>
          </Transition>
        </router-link>
      </nav>

      <!-- User footer -->
      <div class="sidebar-user">
        <div class="user-avatar">{{ userInitial }}</div>
        <Transition name="label">
          <div class="user-info" v-show="!sidebarCollapsed">
            <span class="user-name">{{ session.name }}</span>
            <span class="user-role">{{ session.role }}</span>
          </div>
        </Transition>
        <Transition name="label">
          <button class="user-logout" v-show="!sidebarCollapsed" @click="logout" title="Sign out">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              width="15"
              height="15"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </Transition>
      </div>
    </aside>

    <!-- ══ MAIN AREA ══ -->
    <div class="main-area">
      <!-- Top Navbar -->
      <header class="topbar">
        <div class="topbar-left">
          <!-- Collapse toggle -->
          <button class="collapse-btn" @click="sidebarCollapsed = !sidebarCollapsed">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              width="18"
              height="18"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div class="topbar-page-title">{{ currentPageTitle }}</div>
        </div>

        <div class="topbar-right">
          <!-- Search -->
          <div class="topbar-search">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              width="14"
              height="14"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input type="text" placeholder="Search…" v-model="searchQuery" />
          </div>

          <!-- Alert bell -->
          <div class="topbar-icon-btn" @click="$router.push('/dashboard/alerts')">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              width="17"
              height="17"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span class="icon-badge" v-if="alertCount > 0">{{ alertCount }}</span>
          </div>

          <!-- Avatar -->
          <div class="topbar-avatar">{{ userInitial }}</div>
        </div>
      </header>

      <!-- Page content -->
      <main class="page-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { SESSION_KEY } from '@/constants/users'

const router = useRouter()
const route = useRoute()

// ── Session ───────────────────────────────────
const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY)
const session = ref(raw ? JSON.parse(raw) : { name: 'User', role: 'Staff' })

const userInitial = computed(() =>
  session.value.name ? session.value.name.charAt(0).toUpperCase() : 'U',
)

// ── Sidebar ───────────────────────────────────
const sidebarCollapsed = ref(false)
const searchQuery = ref('')
const alertCount = ref(3)

// ── Navigation ────────────────────────────────
const mainNav = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="17" height="17"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
  },
  {
    to: '/dashboard/inventory',
    label: 'Products / Inventory',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="17" height="17"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`,
  },
  {
    to: '/dashboard/categories',
    label: 'Categories',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="17" height="17"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  },
  {
    to: '/dashboard/alerts',
    label: 'Stock Alerts',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="17" height="17"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    badge: 3,
  },
  {
    to: '/dashboard/activities',
    label: 'Activities',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="17" height="17"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="14" x2="8" y2="14"/><line x1="12" y1="14" x2="12" y2="14"/><line x1="16" y1="14" x2="16" y2="14"/></svg>`,
  },
  {
    to: '/dashboard/reports',
    label: 'Reports',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="17" height="17"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  },
]

const systemNav = [
  {
    to: '/dashboard/users',
    label: 'User Management',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="17" height="17"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  },
  {
    to: '/dashboard/settings',
    label: 'Settings',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="17" height="17"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  },
]

// ── Page title ────────────────────────────────
const pageTitles = {
  '/dashboard': 'Dashboard Overview',
  '/dashboard/inventory': 'Products & Inventory',
  '/dashboard/categories': 'Categories',
  '/dashboard/alerts': 'Stock Alerts',
  '/dashboard/activities': 'Team Activities',
  '/dashboard/reports': 'Reports',
  '/dashboard/users': 'User Management',
  '/dashboard/settings': 'Settings',
}
const currentPageTitle = computed(() => pageTitles[route.path] || 'Dashboard')

// ── Logout ────────────────────────────────────
function logout() {
  localStorage.removeItem(SESSION_KEY)
  sessionStorage.removeItem(SESSION_KEY)
  router.push('/')
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Outfit:wght@300;400;500;600&display=swap');

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
html,
body,
#app {
  width: 100%;
  height: 100%;
  font-family: 'Outfit', sans-serif;
  background: #f7f3f4;
  overflow: hidden;
}
</style>

<style scoped>
/* ── ROOT ─────────────────────────────────── */
.dashboard-root {
  display: flex;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #f7f3f4;
}

/* ══ SIDEBAR ══════════════════════════════════ */
.sidebar {
  width: 240px;
  flex-shrink: 0;
  background: #b01020;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: width 0.28s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  position: relative;
  z-index: 10;
}
.sidebar.collapsed {
  width: 64px;
}

/* Decorative circle */
.sidebar::before {
  content: '';
  position: absolute;
  top: -80px;
  right: -80px;
  width: 220px;
  height: 220px;
  border: 50px solid rgba(255, 255, 255, 0.05);
  border-radius: 50%;
  pointer-events: none;
}

/* Brand */
.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 14px 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
  min-height: 68px;
}
.sidebar-logo-icon {
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  flex-shrink: 0;
}
.sidebar-logo-icon svg {
  width: 18px;
  height: 18px;
}
.sidebar-brand-text {
  overflow: hidden;
  white-space: nowrap;
}
.sidebar-brand-name {
  display: block;
  font-family: 'Cormorant Garamond', serif;
  font-size: 17px;
  font-weight: 600;
  color: white;
  letter-spacing: 0.3px;
  line-height: 1.2;
}
.sidebar-brand-sub {
  display: block;
  font-size: 9px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin-top: 1px;
}

/* Nav */
.sidebar-nav {
  flex: 1;
  padding: 14px 10px;
  overflow-y: auto;
  overflow-x: hidden;
}
.sidebar-nav::-webkit-scrollbar {
  width: 0;
}

.nav-section-label {
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.35);
  padding: 0 8px;
  margin: 8px 0 6px;
  white-space: nowrap;
  overflow: hidden;
}
.nav-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin: 10px 0;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 10px;
  cursor: pointer;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.65);
  transition: all 0.18s;
  margin-bottom: 2px;
  white-space: nowrap;
  overflow: hidden;
  position: relative;
}
.nav-item:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}
.nav-item.active {
  background: rgba(255, 255, 255, 0.18);
  color: white;
}
.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 20%;
  bottom: 20%;
  width: 3px;
  background: white;
  border-radius: 0 3px 3px 0;
}
.nav-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
}
.nav-label {
  font-size: 13px;
  font-weight: 400;
  overflow: hidden;
  white-space: nowrap;
}
.nav-badge {
  margin-left: auto;
  background: rgba(255, 255, 255, 0.25);
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 1px 7px;
  border-radius: 20px;
  flex-shrink: 0;
}

/* User footer */
.sidebar-user {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
  min-height: 60px;
}
.user-avatar {
  width: 32px;
  height: 32px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  color: white;
  flex-shrink: 0;
  border: 1.5px solid rgba(255, 255, 255, 0.3);
}
.user-info {
  flex: 1;
  overflow: hidden;
}
.user-name {
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: white;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.user-role {
  display: block;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 1px;
}
.user-logout {
  background: none;
  border: none;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.45);
  display: flex;
  align-items: center;
  padding: 4px;
  border-radius: 6px;
  transition: color 0.18s;
  flex-shrink: 0;
}
.user-logout:hover {
  color: white;
}

/* ══ MAIN AREA ════════════════════════════════ */
.main-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-width: 0;
}

/* Topbar */
.topbar {
  height: 60px;
  background: white;
  border-bottom: 1px solid #ede3e5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  flex-shrink: 0;
  box-shadow: 0 1px 4px rgba(176, 16, 32, 0.06);
}
.topbar-left {
  display: flex;
  align-items: center;
  gap: 16px;
}
.collapse-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #9a8589;
  display: flex;
  align-items: center;
  padding: 6px;
  border-radius: 8px;
  transition: all 0.18s;
}
.collapse-btn:hover {
  background: #fff5f6;
  color: #b01020;
}
.topbar-page-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  font-weight: 600;
  color: #1a1016;
  letter-spacing: 0.3px;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}
.topbar-search {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f7f3f4;
  border: 1.5px solid #ede3e5;
  border-radius: 10px;
  padding: 7px 14px;
  transition: all 0.2s;
}
.topbar-search:focus-within {
  border-color: #b01020;
  background: white;
  box-shadow: 0 0 0 3px rgba(176, 16, 32, 0.07);
}
.topbar-search svg {
  color: #9a8589;
  flex-shrink: 0;
}
.topbar-search input {
  border: none;
  background: none;
  outline: none;
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  color: #1a1016;
  width: 180px;
}
.topbar-search input::placeholder {
  color: #c4adaf;
}

.topbar-icon-btn {
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: #f7f3f4;
  border: 1.5px solid #ede3e5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #9a8589;
  transition: all 0.18s;
}
.topbar-icon-btn:hover {
  background: #fff5f6;
  border-color: #b01020;
  color: #b01020;
}
.icon-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: #b01020;
  color: white;
  font-size: 9px;
  font-weight: 700;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
}
.topbar-avatar {
  width: 36px;
  height: 36px;
  background: #b01020;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  color: white;
  cursor: pointer;
  border: 2px solid rgba(176, 16, 32, 0.2);
}

/* Page content */
.page-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 28px;
}
.page-content::-webkit-scrollbar {
  width: 5px;
}
.page-content::-webkit-scrollbar-track {
  background: transparent;
}
.page-content::-webkit-scrollbar-thumb {
  background: #e0cbce;
  border-radius: 3px;
}

/* ── LABEL TRANSITION ─────────────────────── */
.label-enter-active {
  transition:
    opacity 0.2s 0.05s,
    transform 0.2s 0.05s;
}
.label-leave-active {
  transition:
    opacity 0.12s,
    transform 0.12s;
}
.label-enter-from {
  opacity: 0;
  transform: translateX(-6px);
}
.label-leave-to {
  opacity: 0;
  transform: translateX(-6px);
}
</style>
