<template>
  <div class="bg-paper min-h-screen py-12">
    <div class="max-w-6xl mx-auto px-5 sm:px-8">
      <!-- Toast Banner -->
      <div
        v-if="toast.message"
        :class="[
          'fixed bottom-5 right-5 z-50 px-5 py-3 rounded-xl shadow-lg border text-sm font-medium',
          toast.type === 'error'
            ? 'bg-terracotta text-paper border-terracotta-dark'
            : 'bg-forest text-paper border-forest-deep',
        ]"
      >
        {{ toast.message }}
      </div>

      <!-- Login View -->
      <div v-if="!isAuthenticated" class="max-w-md mx-auto py-16">
        <div class="bg-paper-light border border-forest/15 rounded-2xl p-8 shadow-sm">
          <div class="text-center mb-6">
            <div class="w-12 h-12 rounded-full bg-forest/10 text-forest flex items-center justify-center mx-auto mb-3">
              <Lock class="w-5 h-5" />
            </div>
            <h1 class="font-serif text-3xl font-semibold text-forest">Admin Panel</h1>
            <p class="text-xs uppercase tracking-[0.18em] text-ink-muted mt-1">
              Sewakunj Eco Stay Management
            </p>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                Password
              </label>
              <input
                v-model="password"
                type="password"
                required
                placeholder="Enter admin password"
                class="w-full px-4 py-2.5 rounded-lg bg-paper border border-forest/15 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-terracotta/40"
              />
            </div>

            <p v-if="loginError" class="text-xs text-terracotta-dark">{{ loginError }}</p>

            <button
              type="submit"
              :disabled="loggingIn"
              class="w-full py-2.5 rounded-full bg-forest text-paper text-sm font-medium hover:bg-forest-deep transition-colors disabled:opacity-60"
            >
              {{ loggingIn ? 'Signing in...' : 'Login to Dashboard' }}
            </button>
          </form>

          <p class="mt-5 text-center text-xs text-ink-muted">
            Default password: <code class="bg-paper-dark px-2 py-0.5 rounded">sewakunj2024@secure</code>
          </p>
        </div>
      </div>

      <!-- Authenticated Dashboard -->
      <div v-else class="space-y-8">
        <!-- Top Bar -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-forest/15">
          <div>
            <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">Management</p>
            <h1 class="font-serif text-3xl font-semibold text-forest">Sewakunj Admin</h1>
          </div>
          <div class="flex items-center gap-3">
            <NuxtLink
              to="/"
              class="px-4 py-2 rounded-full border border-forest/20 text-xs font-medium text-forest hover:bg-forest/5 transition-colors"
            >
              View Site
            </NuxtLink>
            <button
              type="button"
              @click="logout"
              class="px-4 py-2 rounded-full bg-forest text-paper text-xs font-medium hover:bg-forest-deep transition-colors inline-flex items-center gap-1.5"
            >
              <LogOut class="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        <!-- Tabs -->
        <div class="flex gap-2 overflow-x-auto pb-1">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            @click="activeTab = tab.id"
            :class="[
              'px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap',
              activeTab === tab.id
                ? 'bg-forest text-paper'
                : 'bg-paper-light border border-forest/15 text-ink-muted hover:text-forest',
            ]"
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- Dashboard Overview -->
        <div v-if="activeTab === 'dashboard'" class="space-y-6">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div class="bg-paper-light border border-forest/12 rounded-2xl p-6">
              <p class="text-xs uppercase tracking-wider text-ink-muted">Total Rooms</p>
              <p class="font-serif text-4xl font-semibold text-forest mt-1">{{ rooms.length }}</p>
            </div>
            <div class="bg-paper-light border border-forest/12 rounded-2xl p-6">
              <p class="text-xs uppercase tracking-wider text-ink-muted">Gallery Images</p>
              <p class="font-serif text-4xl font-semibold text-forest mt-1">{{ gallery.length }}</p>
            </div>
            <div class="bg-paper-light border border-forest/12 rounded-2xl p-6">
              <p class="text-xs uppercase tracking-wider text-ink-muted">Testimonials</p>
              <p class="font-serif text-4xl font-semibold text-forest mt-1">{{ testimonials.length }}</p>
            </div>
          </div>

          <div class="bg-paper-light border border-forest/12 rounded-2xl p-6 space-y-2 text-sm text-ink-muted">
            <h2 class="font-serif text-2xl font-semibold text-forest mb-2">Quick Guide</h2>
            <p>• Use the tabs above to manage <strong>Rooms</strong>, <strong>Gallery</strong>, and <strong>Testimonials</strong>.</p>
            <p>• Uploaded images are compressed automatically in the browser and saved to your Google Apps Script backend.</p>
            <p>• Changes appear on the live website immediately after saving.</p>
          </div>
        </div>

        <!-- Rooms Manager -->
        <div v-if="activeTab === 'rooms'" class="space-y-6">
          <div class="flex items-center justify-between">
            <h2 class="font-serif text-2xl font-semibold text-forest">Rooms ({{ rooms.length }})</h2>
            <button
              type="button"
              @click="openRoomModal()"
              class="px-5 py-2 rounded-full bg-forest text-paper text-xs font-medium inline-flex items-center gap-1.5"
            >
              <Plus class="w-4 h-4" />
              <span>Add Room</span>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="r in rooms"
              :key="r.id"
              class="bg-paper-light border border-forest/12 rounded-2xl overflow-hidden flex flex-col"
            >
              <img :src="r.image" :alt="r.name" class="aspect-video w-full object-cover bg-paper-dark" />
              <div class="p-4 flex-1 flex flex-col">
                <div class="flex items-baseline justify-between gap-2">
                  <h3 class="font-serif text-xl font-semibold text-forest">{{ r.name }}</h3>
                  <span class="text-sm font-semibold text-terracotta">₹{{ r.price }}/{{ r.priceUnit }}</span>
                </div>
                <p class="text-xs text-ink-muted mt-1 line-clamp-2">{{ r.description }}</p>
                <div class="mt-auto pt-4 flex gap-2">
                  <button
                    type="button"
                    @click="openRoomModal(r)"
                    class="flex-1 py-1.5 rounded-lg border border-forest/20 text-xs font-medium text-forest hover:bg-forest/5"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    @click="removeRoom(r.id)"
                    class="px-3 py-1.5 rounded-lg border border-terracotta/30 text-xs font-medium text-terracotta hover:bg-terracotta/10"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Gallery Manager -->
        <div v-if="activeTab === 'gallery'" class="space-y-6">
          <div class="flex items-center justify-between">
            <h2 class="font-serif text-2xl font-semibold text-forest">Gallery ({{ gallery.length }})</h2>
            <button
              type="button"
              @click="openGalleryModal()"
              class="px-5 py-2 rounded-full bg-forest text-paper text-xs font-medium inline-flex items-center gap-1.5"
            >
              <Plus class="w-4 h-4" />
              <span>Add Image</span>
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="g in gallery"
              :key="g.id"
              class="bg-paper-light border border-forest/12 rounded-2xl overflow-hidden"
            >
              <img :src="g.image" :alt="g.title" class="aspect-video w-full object-cover bg-paper-dark" />
              <div class="p-4 flex items-center justify-between gap-2">
                <div>
                  <h3 class="font-serif text-lg font-semibold text-forest">{{ g.title }}</h3>
                  <p class="text-[11px] uppercase tracking-wider text-ink-muted">{{ g.category }}</p>
                </div>
                <div class="flex gap-2">
                  <button
                    type="button"
                    @click="openGalleryModal(g)"
                    class="px-3 py-1 rounded-lg border border-forest/20 text-xs text-forest"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    @click="removeGallery(g.id)"
                    class="px-3 py-1 rounded-lg border border-terracotta/30 text-xs text-terracotta"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Testimonials Manager -->
        <div v-if="activeTab === 'testimonials'" class="space-y-6">
          <div class="flex items-center justify-between">
            <h2 class="font-serif text-2xl font-semibold text-forest">
              Testimonials ({{ testimonials.length }})
            </h2>
            <button
              type="button"
              @click="openTestimonialModal()"
              class="px-5 py-2 rounded-full bg-forest text-paper text-xs font-medium inline-flex items-center gap-1.5"
            >
              <Plus class="w-4 h-4" />
              <span>Add Testimonial</span>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              v-for="t in testimonials"
              :key="t.id"
              class="bg-paper-light border border-forest/12 rounded-2xl p-5 flex flex-col gap-3"
            >
              <div class="flex items-center gap-3">
                <img
                  v-if="t.avatar"
                  :src="t.avatar"
                  :alt="t.name"
                  class="w-11 h-11 rounded-full object-cover border border-forest/15"
                />
                <div>
                  <h3 class="font-serif text-xl font-semibold text-forest">{{ t.name }}</h3>
                  <p class="text-xs text-ink-muted">{{ t.location }} · {{ t.rating }}/5</p>
                </div>
              </div>
              <p class="text-sm text-forest/85 italic">“{{ t.text }}”</p>
              <div class="mt-auto flex gap-2 pt-2">
                <button
                  type="button"
                  @click="openTestimonialModal(t)"
                  class="px-3 py-1 rounded-lg border border-forest/20 text-xs text-forest"
                >
                  Edit
                </button>
                <button
                  type="button"
                  @click="removeTestimonial(t.id)"
                  class="px-3 py-1 rounded-lg border border-terracotta/30 text-xs text-terracotta"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Room Modal -->
    <Teleport to="body">
      <div v-if="roomModalOpen" class="fixed inset-0 z-50 bg-forest-deep/60 flex items-center justify-center p-4">
        <div class="bg-paper-light border border-forest/15 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4">
          <h3 class="font-serif text-2xl font-semibold text-forest">
            {{ editingRoomId ? 'Edit Room' : 'Add New Room' }}
          </h3>

          <div class="space-y-3 text-sm">
            <input v-model="roomForm.name" placeholder="Room Name *" class="w-full px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
            <textarea v-model="roomForm.description" rows="2" placeholder="Description *" class="w-full px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
            <div class="grid grid-cols-2 gap-3">
              <input v-model.number="roomForm.price" type="number" placeholder="Price (₹) *" class="px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
              <input v-model="roomForm.priceUnit" placeholder="Unit (night)" class="px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
            </div>
            <div class="grid grid-cols-3 gap-3">
              <input v-model.number="roomForm.maxGuests" type="number" placeholder="Max Guests" class="px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
              <input v-model="roomForm.bedType" placeholder="Bed Type" class="px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
              <input v-model="roomForm.size" placeholder="Size (e.g. 250 sq ft)" class="px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <input v-model="roomForm.badge" placeholder="Badge (e.g. Popular)" class="px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
              <input v-model="roomForm.amenitiesText" placeholder="Amenities (AC, TV, WiFi)" class="px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1">Room Image *</label>
              <input type="file" accept="image/*" @change="(e) => handleImageUpload(e, 'room')" class="text-xs" />
              <img v-if="roomForm.image" :src="roomForm.image" alt="Preview" class="mt-2 h-32 w-full object-cover rounded-lg" />
            </div>
          </div>

          <div class="flex justify-end gap-3 pt-2">
            <button type="button" @click="roomModalOpen = false" class="px-4 py-2 rounded-full border border-forest/20 text-xs">Cancel</button>
            <button type="button" @click="submitRoom" :disabled="saving" class="px-5 py-2 rounded-full bg-forest text-paper text-xs font-medium">
              {{ saving ? 'Saving...' : 'Save Room' }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Gallery Modal -->
    <Teleport to="body">
      <div v-if="galleryModalOpen" class="fixed inset-0 z-50 bg-forest-deep/60 flex items-center justify-center p-4">
        <div class="bg-paper-light border border-forest/15 rounded-2xl max-w-md w-full p-6 space-y-4">
          <h3 class="font-serif text-2xl font-semibold text-forest">
            {{ editingGalleryId ? 'Edit Gallery Item' : 'Add Gallery Item' }}
          </h3>
          <div class="space-y-3 text-sm">
            <input v-model="galleryForm.title" placeholder="Title *" class="w-full px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
            <select v-model="galleryForm.category" class="w-full px-3.5 py-2 rounded-lg bg-paper border border-forest/15">
              <option value="general">General</option>
              <option value="rooms">Rooms</option>
              <option value="nature">Nature</option>
              <option value="food">Food</option>
              <option value="activities">Activities</option>
            </select>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1">Image *</label>
              <input type="file" accept="image/*" @change="(e) => handleImageUpload(e, 'gallery')" class="text-xs" />
              <img v-if="galleryForm.image" :src="galleryForm.image" alt="Preview" class="mt-2 h-32 w-full object-cover rounded-lg" />
            </div>
          </div>
          <div class="flex justify-end gap-3 pt-2">
            <button type="button" @click="galleryModalOpen = false" class="px-4 py-2 rounded-full border border-forest/20 text-xs">Cancel</button>
            <button type="button" @click="submitGallery" :disabled="saving" class="px-5 py-2 rounded-full bg-forest text-paper text-xs font-medium">
              {{ saving ? 'Saving...' : 'Save Item' }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Testimonial Modal -->
    <Teleport to="body">
      <div v-if="testimonialModalOpen" class="fixed inset-0 z-50 bg-forest-deep/60 flex items-center justify-center p-4">
        <div class="bg-paper-light border border-forest/15 rounded-2xl max-w-md w-full p-6 space-y-4">
          <h3 class="font-serif text-2xl font-semibold text-forest">
            {{ editingTestimonialId ? 'Edit Testimonial' : 'Add Testimonial' }}
          </h3>
          <div class="space-y-3 text-sm">
            <input v-model="testimonialForm.name" placeholder="Guest Name *" class="w-full px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
            <div class="grid grid-cols-2 gap-3">
              <input v-model="testimonialForm.location" placeholder="City / Location" class="px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
              <input v-model.number="testimonialForm.rating" type="number" min="1" max="5" placeholder="Rating (1-5)" class="px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
            </div>
            <textarea v-model="testimonialForm.text" rows="3" placeholder="Review text *" class="w-full px-3.5 py-2 rounded-lg bg-paper border border-forest/15" />
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1">Guest Avatar</label>
              <input type="file" accept="image/*" @change="(e) => handleImageUpload(e, 'avatar')" class="text-xs" />
              <img v-if="testimonialForm.avatar" :src="testimonialForm.avatar" alt="Avatar" class="mt-2 h-16 w-16 rounded-full object-cover" />
            </div>
          </div>
          <div class="flex justify-end gap-3 pt-2">
            <button type="button" @click="testimonialModalOpen = false" class="px-4 py-2 rounded-full border border-forest/20 text-xs">Cancel</button>
            <button type="button" @click="submitTestimonial" :disabled="saving" class="px-5 py-2 rounded-full bg-forest text-paper text-xs font-medium">
              {{ saving ? 'Saving...' : 'Save Testimonial' }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { Lock, LogOut, Plus } from 'lucide-vue-next'
import {
  compressImageToBase64,
  validateImageFile,
  type GalleryItem,
  type Room,
  type Testimonial,
} from '~/composables/useSewakunjApi'

const {
  rooms,
  gallery,
  testimonials,
  fetchAllData,
  saveRoom,
  deleteRoom,
  saveGallery,
  deleteGallery,
  saveTestimonial,
  deleteTestimonial,
} = useSewakunjData()

const { isAuthenticated, hydrate, login, logout } = useSewakunjAdminAuth()

const password = ref('')
const loggingIn = ref(false)
const loginError = ref('')
const saving = ref(false)
const activeTab = ref<'dashboard' | 'rooms' | 'gallery' | 'testimonials'>('dashboard')

const tabs = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'testimonials', label: 'Testimonials' },
] as const

const toast = reactive({ message: '', type: 'success' as 'success' | 'error' })
function showToast(message: string, type: 'success' | 'error' = 'success') {
  toast.message = message
  toast.type = type
  setTimeout(() => {
    toast.message = ''
  }, 3200)
}

onMounted(() => {
  hydrate()
  fetchAllData(true)
})

async function handleLogin() {
  loggingIn.value = true
  loginError.value = ''
  const ok = await login(password.value)
  loggingIn.value = false
  if (!ok) {
    loginError.value = 'Invalid password. Please try again.'
  } else {
    password.value = ''
    fetchAllData(true)
  }
}

async function handleImageUpload(event: Event, target: 'room' | 'gallery' | 'avatar') {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  const check = validateImageFile(file)
  if (!check.valid) {
    showToast(check.error || 'Invalid image', 'error')
    return
  }

  try {
    const maxW = target === 'avatar' ? 200 : 800
    const b64 = await compressImageToBase64(file, maxW)
    if (target === 'room') roomForm.image = b64
    if (target === 'gallery') galleryForm.image = b64
    if (target === 'avatar') testimonialForm.avatar = b64
    showToast('Image ready!')
  } catch {
    showToast('Failed to process image', 'error')
  }
}

// Room CRUD
const roomModalOpen = ref(false)
const editingRoomId = ref<string | null>(null)
const roomForm = reactive({
  name: '',
  description: '',
  price: 1200,
  priceUnit: 'night',
  maxGuests: 2,
  bedType: 'Double',
  size: '',
  badge: '',
  amenitiesText: '',
  image: '',
})

function openRoomModal(room?: Room) {
  editingRoomId.value = room?.id || null
  roomForm.name = room?.name || ''
  roomForm.description = room?.description || ''
  roomForm.price = room?.price || 1200
  roomForm.priceUnit = room?.priceUnit || 'night'
  roomForm.maxGuests = room?.maxGuests || 2
  roomForm.bedType = room?.bedType || 'Double'
  roomForm.size = room?.size || ''
  roomForm.badge = room?.badge || ''
  roomForm.amenitiesText = (room?.amenities || []).join(', ')
  roomForm.image = room?.image || ''
  roomModalOpen.value = true
}

async function submitRoom() {
  if (!roomForm.name || !roomForm.image) {
    showToast('Please enter room name and upload an image', 'error')
    return
  }
  saving.value = true
  const payload: Partial<Room> = {
    id: editingRoomId.value || undefined,
    name: roomForm.name,
    description: roomForm.description,
    price: Number(roomForm.price),
    priceUnit: roomForm.priceUnit || 'night',
    maxGuests: Number(roomForm.maxGuests),
    bedType: roomForm.bedType,
    size: roomForm.size,
    badge: roomForm.badge,
    amenities: roomForm.amenitiesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    image: roomForm.image,
    order: rooms.value.length + 1,
    active: true,
  }
  const res = await saveRoom(payload)
  saving.value = false
  if (res.success) {
    showToast(editingRoomId.value ? 'Room updated!' : 'Room added!')
    roomModalOpen.value = false
    fetchAllData(true)
  } else {
    showToast(res.error || 'Failed to save room', 'error')
  }
}

async function removeRoom(id: string) {
  if (!confirm('Delete this room?')) return
  const res = await deleteRoom(id)
  if (res.success) {
    showToast('Room deleted')
    fetchAllData(true)
  } else {
    showToast(res.error || 'Failed to delete room', 'error')
  }
}

// Gallery CRUD
const galleryModalOpen = ref(false)
const editingGalleryId = ref<string | null>(null)
const galleryForm = reactive({ title: '', category: 'general', image: '' })

function openGalleryModal(item?: GalleryItem) {
  editingGalleryId.value = item?.id || null
  galleryForm.title = item?.title || ''
  galleryForm.category = item?.category || 'general'
  galleryForm.image = item?.image || ''
  galleryModalOpen.value = true
}

async function submitGallery() {
  if (!galleryForm.title || !galleryForm.image) {
    showToast('Please enter title and upload an image', 'error')
    return
  }
  saving.value = true
  const res = await saveGallery({
    id: editingGalleryId.value || undefined,
    title: galleryForm.title,
    category: galleryForm.category,
    image: galleryForm.image,
    order: gallery.value.length + 1,
    active: true,
  })
  saving.value = false
  if (res.success) {
    showToast(editingGalleryId.value ? 'Gallery item updated!' : 'Gallery item added!')
    galleryModalOpen.value = false
    fetchAllData(true)
  } else {
    showToast(res.error || 'Failed to save gallery item', 'error')
  }
}

async function removeGallery(id: string) {
  if (!confirm('Delete this gallery item?')) return
  const res = await deleteGallery(id)
  if (res.success) {
    showToast('Gallery item deleted')
    fetchAllData(true)
  } else {
    showToast(res.error || 'Failed to delete', 'error')
  }
}

// Testimonial CRUD
const testimonialModalOpen = ref(false)
const editingTestimonialId = ref<string | null>(null)
const testimonialForm = reactive({ name: '', location: '', rating: 5, text: '', avatar: '' })

function openTestimonialModal(item?: Testimonial) {
  editingTestimonialId.value = item?.id || null
  testimonialForm.name = item?.name || ''
  testimonialForm.location = item?.location || ''
  testimonialForm.rating = item?.rating || 5
  testimonialForm.text = item?.text || ''
  testimonialForm.avatar = item?.avatar || ''
  testimonialModalOpen.value = true
}

async function submitTestimonial() {
  if (!testimonialForm.name || !testimonialForm.text) {
    showToast('Please enter guest name and review text', 'error')
    return
  }
  saving.value = true
  const res = await saveTestimonial({
    id: editingTestimonialId.value || undefined,
    name: testimonialForm.name,
    location: testimonialForm.location,
    rating: Number(testimonialForm.rating) || 5,
    text: testimonialForm.text,
    avatar: testimonialForm.avatar,
    date: new Date().toISOString(),
    order: testimonials.value.length + 1,
    active: true,
  })
  saving.value = false
  if (res.success) {
    showToast(editingTestimonialId.value ? 'Testimonial updated!' : 'Testimonial added!')
    testimonialModalOpen.value = false
    fetchAllData(true)
  } else {
    showToast(res.error || 'Failed to save testimonial', 'error')
  }
}

async function removeTestimonial(id: string) {
  if (!confirm('Delete this testimonial?')) return
  const res = await deleteTestimonial(id)
  if (res.success) {
    showToast('Testimonial deleted')
    fetchAllData(true)
  } else {
    showToast(res.error || 'Failed to delete', 'error')
  }
}

useSeoMeta({
  title: 'Admin Portal',
  robots: 'noindex, nofollow',
})
</script>
