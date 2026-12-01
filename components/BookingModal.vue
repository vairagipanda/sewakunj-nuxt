<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div class="absolute inset-0 bg-forest-deep/65 backdrop-blur-sm" @click="close" />

      <div class="relative bg-paper-light border border-forest/15 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div class="bg-forest text-paper px-6 py-5 flex items-start justify-between">
          <div>
            <p class="text-[10px] uppercase tracking-[0.2em] text-terracotta-light font-semibold">
              Charkhole Mountain Retreat
            </p>
            <h2 id="booking-modal-title" class="font-serif text-2xl font-semibold mt-0.5">
              Plan Your Stay
            </h2>
          </div>
          <button
            type="button"
            @click="close"
            class="p-1.5 rounded-full text-paper/70 hover:text-paper hover:bg-paper/10 transition-colors"
            aria-label="Close booking dialog"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
          <div v-if="selectedRoom" class="px-3.5 py-2 rounded-lg bg-terracotta/10 border border-terracotta/25 text-xs text-forest">
            Inquiring about: <strong class="font-semibold">{{ selectedRoom }}</strong>
          </div>

          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
              Your Name
            </label>
            <input
              v-model="form.name"
              type="text"
              required
              placeholder="Enter your full name"
              class="w-full px-3.5 py-2.5 rounded-lg bg-paper border border-forest/15 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-terracotta/40"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                Phone Number
              </label>
              <input
                v-model="form.phone"
                type="tel"
                required
                placeholder="10-digit mobile"
                class="w-full px-3.5 py-2.5 rounded-lg bg-paper border border-forest/15 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-terracotta/40"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                Guests
              </label>
              <select
                v-model.number="form.guests"
                class="w-full px-3.5 py-2.5 rounded-lg bg-paper border border-forest/15 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-terracotta/40"
              >
                <option v-for="n in 8" :key="n" :value="n">{{ n }} {{ n === 1 ? 'Guest' : 'Guests' }}</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                Check-in
              </label>
              <input
                v-model="form.checkIn"
                type="date"
                required
                class="w-full px-3.5 py-2.5 rounded-lg bg-paper border border-forest/15 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-terracotta/40"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                Check-out
              </label>
              <input
                v-model="form.checkOut"
                type="date"
                required
                class="w-full px-3.5 py-2.5 rounded-lg bg-paper border border-forest/15 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-terracotta/40"
              />
            </div>
          </div>

          <button
            type="submit"
            class="w-full py-3 rounded-full bg-forest text-paper text-sm font-medium hover:bg-forest-deep transition-colors flex items-center justify-center gap-2"
          >
            <span>Send Inquiry via WhatsApp</span>
            <ArrowRight class="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ArrowRight, X } from 'lucide-vue-next'

const { isOpen, selectedRoom, close } = useBookingModal()
const config = useRuntimeConfig()

const today = new Date().toISOString().split('T')[0]
const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0]

const form = reactive({
  name: '',
  phone: '',
  guests: 2,
  checkIn: today,
  checkOut: tomorrow,
})

function handleSubmit() {
  const nights = Math.max(
    1,
    Math.round(
      (new Date(form.checkOut).getTime() - new Date(form.checkIn).getTime()) / 86400000
    ) || 1
  )

  const message = `Hi! I'd like to make a booking inquiry at Sewakunj Eco Stay.

*Booking Details:*
• Name: ${form.name || 'Not provided'}
• Phone: ${form.phone || 'Not provided'}
${selectedRoom.value ? `• Room: ${selectedRoom.value}\n` : ''}• Guests: ${form.guests}
• Check-in: ${form.checkIn}
• Check-out: ${form.checkOut}
• Duration: ${nights} ${nights === 1 ? 'night' : 'nights'}

Please let me know room availability and rates.`

  const url = `https://wa.me/${config.public.whatsappNumber}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank', 'noopener,noreferrer')
  close()
}
</script>
