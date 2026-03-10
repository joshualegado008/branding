// src/composables/useActivities.js
// ─────────────────────────────────────────────
// Activities / Team Task Log for SLU Branding
// ─────────────────────────────────────────────

import { ref, computed } from 'vue'

// ── Mascot options ────────────────────────────
export const MASCOTS = [
  { id: 'megaphone', label: 'Megaphone', emoji: '📣' },
  { id: 'flag', label: 'Flag', emoji: '🚩' },
  { id: 'shirt', label: 'Shirt', emoji: '👕' },
  { id: 'star', label: 'Star Event', emoji: '⭐' },
  { id: 'trophy', label: 'Competition', emoji: '🏆' },
  { id: 'palette', label: 'Design', emoji: '🎨' },
  { id: 'camera', label: 'Photography', emoji: '📷' },
  { id: 'calendar', label: 'Meeting', emoji: '📅' },
  { id: 'box', label: 'Delivery', emoji: '📦' },
  { id: 'pin', label: 'On-site', emoji: '📍' },
]

// ── Status config ─────────────────────────────
export const STATUSES = [
  { value: 'upcoming', label: 'Upcoming', cls: 'status-upcoming' },
  { value: 'ongoing', label: 'Ongoing', cls: 'status-ongoing' },
  { value: 'done', label: 'Done', cls: 'status-done' },
]

// ── Sample data ───────────────────────────────
const activities = ref([
  {
    id: 1,
    mascot: 'megaphone',
    title: 'Foundation Day Tarpaulin Production',
    description:
      'Produce and install all tarpaulin banners for the SLU Foundation Day celebration across 5 buildings.',
    date: '2025-08-10',
    time: '08:00',
    assignedTo: 'Admin User',
    status: 'upcoming',
    notifyBefore: 1,
    inventoryItems: [
      { name: 'Tarpaulin Banner 4x8', qty: 12, sku: 'TAR-001' },
      { name: 'Inkjet Canvas 60"', qty: 2, sku: 'CAN-007' },
    ],
    createdAt: '2025-07-20T09:00:00',
  },
  {
    id: 2,
    mascot: 'shirt',
    title: 'Intramurals Uniform Distribution',
    description:
      'Distribute branded polo shirts to all department team captains before the opening ceremony.',
    date: '2025-08-05',
    time: '07:30',
    assignedTo: 'Staff User',
    status: 'upcoming',
    notifyBefore: 2,
    inventoryItems: [
      { name: 'Polo Shirt (White)', qty: 20, sku: 'POL-004' },
      { name: 'Polo Shirt (Red)', qty: 20, sku: 'POL-008' },
      { name: 'ID Lace Lanyard', qty: 40, sku: 'LAN-006' },
    ],
    createdAt: '2025-07-18T14:00:00',
  },
  {
    id: 3,
    mascot: 'palette',
    title: 'Signage Reprint for Canteen Area',
    description:
      'Reprint damaged canteen signage boards. Coordinate with facilities office for installation schedule.',
    date: '2025-07-28',
    time: '13:00',
    assignedTo: 'Admin User',
    status: 'ongoing',
    notifyBefore: 0,
    inventoryItems: [
      { name: 'Sintra Board 3mm', qty: 4, sku: 'SIN-002' },
      { name: 'Vinyl Sticker Roll', qty: 1, sku: 'VIN-003' },
    ],
    createdAt: '2025-07-25T10:30:00',
  },
  {
    id: 4,
    mascot: 'trophy',
    title: 'Research Conference Giveaway Packing',
    description:
      'Prepare and pack giveaway kits for 80 participants of the annual research conference.',
    date: '2025-07-15',
    time: '09:00',
    assignedTo: 'Staff User',
    status: 'done',
    notifyBefore: 1,
    inventoryItems: [
      { name: 'Mug Sublimation', qty: 80, sku: 'MUG-005' },
      { name: 'Ballpen with Logo', qty: 80, sku: 'PEN-009' },
      { name: 'Eco Bag Sublimation', qty: 80, sku: 'ECO-011' },
    ],
    createdAt: '2025-07-01T08:00:00',
  },
  {
    id: 5,
    mascot: 'box',
    title: 'Retractable Banner Delivery to Admin Building',
    description:
      'Deliver and set up 4 retractable banners in the main lobby for the accreditation visit.',
    date: '2025-07-10',
    time: '06:30',
    assignedTo: 'Staff User',
    status: 'done',
    notifyBefore: 0,
    inventoryItems: [{ name: 'Retractable Banner 3x6', qty: 4, sku: 'RET-012' }],
    createdAt: '2025-07-05T11:00:00',
  },
])

// ── Computed ──────────────────────────────────
const upcomingCount = computed(() => activities.value.filter((a) => a.status === 'upcoming').length)
const ongoingCount = computed(() => activities.value.filter((a) => a.status === 'ongoing').length)
const doneCount = computed(() => activities.value.filter((a) => a.status === 'done').length)

// Activities due today or within notifyBefore days
const notifications = computed(() => {
  const now = new Date()
  return activities.value.filter((a) => {
    if (a.status === 'done') return false
    const eventDate = new Date(a.date)
    const diffDays = Math.ceil((eventDate - now) / (1000 * 60 * 60 * 24))
    return diffDays <= a.notifyBefore + 1 && diffDays >= 0
  })
})

// ── Helpers ───────────────────────────────────
function getMascot(id) {
  return MASCOTS.find((m) => m.id === id) || MASCOTS[0]
}

function getStatus(value) {
  return STATUSES.find((s) => s.value === value) || STATUSES[0]
}

function formatDate(dateStr, timeStr) {
  if (!dateStr) return ''
  const d = new Date(`${dateStr}T${timeStr || '00:00'}`)
  return (
    d.toLocaleDateString('en-PH', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }) + (timeStr ? ` · ${formatTime(timeStr)}` : '')
  )
}

function formatTime(timeStr) {
  if (!timeStr) return ''
  const [h, m] = timeStr.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${ampm}`
}

function daysUntil(dateStr) {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const event = new Date(dateStr)
  const diff = Math.ceil((event - now) / (1000 * 60 * 60 * 24))
  if (diff < 0) return 'Past'
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  return `In ${diff} days`
}

// ── CRUD ──────────────────────────────────────
let nextId = 6

function addActivity(data) {
  activities.value.unshift({ ...data, id: nextId++, createdAt: new Date().toISOString() })
}

function updateActivity(id, data) {
  const i = activities.value.findIndex((a) => a.id === id)
  if (i !== -1) activities.value[i] = { ...activities.value[i], ...data }
}

function deleteActivity(id) {
  activities.value = activities.value.filter((a) => a.id !== id)
}

function updateStatus(id, status) {
  updateActivity(id, { status })
}

// ── Export ────────────────────────────────────
export function useActivities() {
  return {
    activities,
    upcomingCount,
    ongoingCount,
    doneCount,
    notifications,
    getMascot,
    getStatus,
    formatDate,
    formatTime,
    daysUntil,
    addActivity,
    updateActivity,
    deleteActivity,
    updateStatus,
  }
}
