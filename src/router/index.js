// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { SESSION_KEY } from '@/constants/users'

// Views
import LoginView from '@/views/LoginView.vue'
import DashboardLayout from '@/views/DashboardLayout.vue'
import DashboardOverview from '@/views/DashboardOverview.vue'

// Lazy-loaded dashboard pages
const InventoryView = () => import('@/views/InventoryView.vue')
const CategoriesView = () => import('@/views/CategoriesView.vue')
const AlertsView = () => import('@/views/AlertsView.vue')
const ActivitiesView = () => import('@/views/ActivitiesView.vue')
const ReportsView = () => import('@/views/ReportsView.vue')
const UsersView = () => import('@/views/UsersView.vue')
const SettingsView = () => import('@/views/SettingsView.vue')

const routes = [
  {
    path: '/',
    name: 'Login',
    component: LoginView,
    meta: { guest: true },
  },
  {
    path: '/dashboard',
    component: DashboardLayout,
    meta: { requiresAuth: true },
    children: [
      { path: '', name: 'Overview', component: DashboardOverview },
      { path: 'inventory', name: 'Inventory', component: InventoryView },
      { path: 'categories', name: 'Categories', component: CategoriesView },
      { path: 'alerts', name: 'Alerts', component: AlertsView },
      { path: 'activities', name: 'Activities', component: ActivitiesView },
      { path: 'reports', name: 'Reports', component: ReportsView },
      { path: 'users', name: 'Users', component: UsersView },
      { path: 'settings', name: 'Settings', component: SettingsView },
    ],
  },
  // Catch-all
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// ── Auth Guard ────────────────────────────────
router.beforeEach((to) => {
  const session = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY)

  if (to.meta.requiresAuth && !session) {
    return { name: 'Login' }
  }
  if (to.meta.guest && session) {
    return { name: 'Overview' }
  }
})

export default router
