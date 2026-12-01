export interface Room {
  id: string
  name: string
  description: string
  price: number
  priceUnit: string
  image: string
  badge?: string
  amenities: string[]
  maxGuests?: number
  bedType?: string
  size?: string
  order?: number
  active?: boolean
}

export interface GalleryItem {
  id: string
  title: string
  image: string
  category: string
  order?: number
  active?: boolean
}

export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  text: string
  avatar?: string
  date?: string
  order?: number
  active?: boolean
}

export interface SiteSettings {
  siteName?: string
  tagline?: string
  about?: string
  address?: string
  email?: string
  phones?: string[]
  logo?: string
  social?: {
    facebook?: string
    instagram?: string
  }
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'Sewakunj Eco Stay',
  tagline: 'Where nature feels like home',
  about:
    'Nestled in the serene hills of Charkhole, Sewakunj Eco Stay offers a perfect retreat into nature with warm hospitality, pine-scented mornings, and panoramic Himalayan views.',
  address: 'Charkhole, Lulagaon Khasmahal, West Bengal 734301',
  email: 'himadridaskol@gmail.com',
  phones: ['9874178324', '9051441326'],
  logo: 'https://i.ibb.co/5gpdRf88/lg.png',
  social: {
    facebook: 'https://www.facebook.com/people/SEWA-KUNJ-ECO-STAY/100089893306132/',
    instagram: 'https://www.instagram.com/sewa_kunj_eco_stay',
  },
}

const CACHE_KEY = 'sewakunj-data-cache-v1'

export function useSewakunjData() {
  const config = useRuntimeConfig()
  const scriptUrl = config.public.scriptUrl

  const rooms = useState<Room[]>('sewakunj-rooms', () => [])
  const gallery = useState<GalleryItem[]>('sewakunj-gallery', () => [])
  const testimonials = useState<Testimonial[]>('sewakunj-testimonials', () => [])
  const settings = useState<SiteSettings>('sewakunj-settings', () => DEFAULT_SETTINGS)
  const isLoading = useState<boolean>('sewakunj-loading', () => false)
  const hasInitiallyLoaded = useState<boolean>('sewakunj-loaded', () => false)
  const hasCachedData = useState<boolean>('sewakunj-has-cache', () => false)
  const error = useState<string | null>('sewakunj-error', () => null)

  function hydrateFromCache() {
    if (!import.meta.client || hasCachedData.value) return
    try {
      const raw = localStorage.getItem(CACHE_KEY)
      if (!raw) return
      const cached = JSON.parse(raw)
      if (cached && typeof cached === 'object') {
        if (Array.isArray(cached.rooms)) rooms.value = cached.rooms
        if (Array.isArray(cached.gallery)) gallery.value = cached.gallery
        if (Array.isArray(cached.testimonials)) testimonials.value = cached.testimonials
        if (cached.settings) settings.value = { ...DEFAULT_SETTINGS, ...cached.settings }
        hasCachedData.value = true
      }
    } catch {
      // ignore malformed cache
    }
  }

  function saveToCache() {
    if (!import.meta.client) return
    try {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          rooms: rooms.value,
          gallery: gallery.value,
          testimonials: testimonials.value,
          settings: settings.value,
          updatedAt: Date.now(),
        })
      )
      hasCachedData.value = true
    } catch {
      // ignore quota exceeded
    }
  }

  async function callApi<T = any>(action: string, payload?: Record<string, any>): Promise<ApiResponse<T>> {
    try {
      const url = `${scriptUrl}${payload ? '' : `?action=${encodeURIComponent(action)}`}`
      const init: RequestInit = payload
        ? {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain' },
            body: JSON.stringify({ action, ...payload }),
            redirect: 'follow',
          }
        : {
            method: 'GET',
            redirect: 'follow',
          }

      const res = await fetch(url, init)
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
      const json = await res.json()

      if (json && typeof json.success === 'boolean') {
        return {
          success: json.success,
          data: json.success ? json.data || json : undefined,
          error: json.success ? undefined : json.message || json.error,
          message: json.message,
        }
      }
      return { success: true, data: json }
    } catch (err) {
      console.error('API Error:', err)
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Unknown error occurred',
      }
    }
  }

  async function fetchAllData(force = false) {
    hydrateFromCache()
    if (hasInitiallyLoaded.value && !force) return
    if (!hasInitiallyLoaded.value && !hasCachedData.value) isLoading.value = true
    error.value = null

    try {
      const res = await callApi<{
        rooms?: Room[]
        gallery?: GalleryItem[]
        testimonials?: Testimonial[]
        settings?: SiteSettings
      }>('getData')

      if (res.success && res.data) {
        rooms.value = (res.data.rooms || []).filter((r) => r.active !== false)
        gallery.value = (res.data.gallery || []).filter((g) => g.active !== false)
        testimonials.value = (res.data.testimonials || []).filter((t) => t.active !== false)
        settings.value = { ...DEFAULT_SETTINGS, ...(res.data.settings || {}) }
        saveToCache()
      } else {
        error.value = res.error || 'Failed to fetch data'
      }
    } catch {
      error.value = 'Failed to fetch data'
    } finally {
      isLoading.value = false
      hasInitiallyLoaded.value = true
    }
  }

  return {
    rooms,
    gallery,
    testimonials,
    settings,
    isLoading,
    hasInitiallyLoaded,
    hasCachedData,
    error,
    callApi,
    hydrateFromCache,
    fetchAllData,
    submitContact: (data: Record<string, any>) => callApi('submitContact', data),
    loginAdmin: (password: string) => callApi<{ token: string }>('login', { password }),
    saveRoom: (room: Partial<Room>) => callApi('saveRoom', room),
    deleteRoom: (id: string) => callApi('deleteRoom', { id }),
    saveGallery: (item: Partial<GalleryItem>) => callApi('saveGallery', item),
    deleteGallery: (id: string) => callApi('deleteGallery', { id }),
    saveTestimonial: (item: Partial<Testimonial>) => callApi('saveTestimonial', item),
    deleteTestimonial: (id: string) => callApi('deleteTestimonial', { id }),
  }
}

export function useSewakunjAdminAuth() {
  const { loginAdmin } = useSewakunjData()
  const isAuthenticated = useState<boolean>('sewakunj-admin-auth', () => false)
  const token = useState<string | null>('sewakunj-admin-token', () => null)

  function hydrate() {
    if (!import.meta.client) return
    try {
      const raw = localStorage.getItem('sewakunj-admin')
      if (raw) {
        const parsed = JSON.parse(raw)
        isAuthenticated.value = Boolean(parsed.isAuthenticated)
        token.value = parsed.token || null
      }
    } catch {
      // ignore malformed storage
    }
  }

  async function login(password: string): Promise<boolean> {
    const res = await loginAdmin(password)
    if (res.success && res.data) {
      isAuthenticated.value = true
      token.value = res.data.token || 'authenticated'
      if (import.meta.client) {
        localStorage.setItem(
          'sewakunj-admin',
          JSON.stringify({ isAuthenticated: true, token: token.value })
        )
      }
      return true
    }
    return false
  }

  function logout() {
    isAuthenticated.value = false
    token.value = null
    if (import.meta.client) {
      localStorage.setItem('sewakunj-admin', JSON.stringify({ isAuthenticated: false, token: null }))
    }
  }

  return {
    isAuthenticated,
    token,
    hydrate,
    login,
    logout,
  }
}

export function validateImageFile(file: File): { valid: boolean; error?: string } {
  const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
  if (!allowed.includes(file.type)) {
    return { valid: false, error: 'Only JPG, PNG, and WebP images are allowed' }
  }
  if (file.size > 5 * 1024 * 1024) {
    return { valid: false, error: 'Image must be less than 5MB' }
  }
  return { valid: true }
}

export function compressImageToBase64(file: File, maxWidth = 800, quality = 0.8): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Failed to read image file'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Failed to decode image'))
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let w = img.width
        let h = img.height
        if (w > maxWidth) {
          h = Math.round((h * maxWidth) / w)
          w = maxWidth
        }
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        if (!ctx) return reject(new Error('Canvas context unavailable'))
        ctx.drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}
