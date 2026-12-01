<template>
  <div class="bg-paper min-h-screen py-14 sm:py-20">
    <div class="max-w-7xl mx-auto px-5 sm:px-8">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-forest/15">
        <div>
          <p class="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink-muted mb-2">
            Accommodations
          </p>
          <h1 class="font-serif text-4xl sm:text-5xl font-semibold text-forest">
            Stays &amp; Mountain Rooms
          </h1>
        </div>
        <p class="text-sm text-ink-muted max-w-md leading-relaxed">
          Thoughtfully appointed rooms crafted for quiet mornings, crisp mountain air, and restful nights in Charkhole.
        </p>
      </div>

      <!-- Loading -->
      <div v-if="isLoading && rooms.length === 0" class="py-20 text-center text-sm text-ink-muted">
        Loading available stays...
      </div>

      <!-- Empty -->
      <div v-else-if="rooms.length === 0" class="py-20 text-center space-y-4">
        <p class="font-serif text-2xl text-forest">Rooms are being updated</p>
        <p class="text-sm text-ink-muted">Reach out directly for current availability and seasonal rates.</p>
        <button
          type="button"
          @click="open()"
          class="px-6 py-2.5 rounded-full bg-forest text-paper text-xs font-medium"
        >
          Inquire on WhatsApp
        </button>
      </div>

      <!-- Rooms Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
        <article
          v-for="room in rooms"
          :key="room.id"
          class="bg-paper-light border border-forest/12 rounded-2xl overflow-hidden flex flex-col group hover:shadow-lg transition-shadow"
        >
          <div class="aspect-[4/3] relative overflow-hidden bg-paper-dark">
            <img
              :src="room.image"
              :alt="room.name"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              v-if="room.badge"
              class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-paper/95 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest shadow-sm"
            >
              {{ room.badge }}
            </span>
          </div>

          <div class="p-6 flex-1 flex flex-col">
            <div class="flex items-baseline justify-between gap-4 mb-2">
              <h2 class="font-serif text-2xl font-semibold text-forest">
                {{ room.name }}
              </h2>
              <div class="text-right shrink-0">
                <span class="font-serif text-2xl font-semibold text-terracotta">₹{{ room.price }}</span>
                <span class="text-xs text-ink-muted">/{{ room.priceUnit || 'night' }}</span>
              </div>
            </div>

            <p class="text-sm text-ink-muted leading-relaxed mb-4">
              {{ room.description }}
            </p>

            <!-- Specs -->
            <div class="flex flex-wrap items-center gap-4 text-xs text-ink-muted mb-4">
              <span v-if="room.maxGuests" class="inline-flex items-center gap-1.5">
                <Users class="w-3.5 h-3.5 text-terracotta" />
                {{ room.maxGuests }} Guests
              </span>
              <span v-if="room.bedType" class="inline-flex items-center gap-1.5">
                <BedDouble class="w-3.5 h-3.5 text-terracotta" />
                {{ room.bedType }} Bed
              </span>
              <span v-if="room.size" class="inline-flex items-center gap-1.5">
                <Maximize2 class="w-3.5 h-3.5 text-terracotta" />
                {{ room.size }}
              </span>
            </div>

            <!-- Amenities -->
            <div v-if="room.amenities?.length" class="flex flex-wrap gap-1.5 mb-6">
              <span
                v-for="(item, idx) in room.amenities"
                :key="idx"
                class="px-2.5 py-1 rounded-full bg-paper border border-forest/12 text-[11px] font-medium text-forest"
              >
                {{ item }}
              </span>
            </div>

            <!-- Actions -->
            <div class="mt-auto pt-4 border-t border-forest/10 flex items-center gap-3">
              <a
                :href="whatsappRoomLink(room)"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 py-2.5 px-4 rounded-full bg-forest text-paper text-xs font-medium text-center hover:bg-forest-deep transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Book via WhatsApp</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                @click="open(room.name)"
                class="px-4 py-2.5 rounded-full border border-forest/25 text-xs font-medium text-forest hover:bg-forest/5 transition-colors"
              >
                Inquire
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight, BedDouble, Maximize2, Users } from 'lucide-vue-next'
import type { Room } from '~/composables/useSewakunjApi'

const { rooms, isLoading } = useSewakunjData()
const { open } = useBookingModal()
const config = useRuntimeConfig()

function whatsappRoomLink(room: Room) {
  const text = `Hi! I'm interested in booking the *${room.name}* at Sewakunj Eco Stay.

• Price: ₹${room.price}/${room.priceUnit || 'night'}
${room.bedType ? `• Bed: ${room.bedType}\n` : ''}${room.maxGuests ? `• Guests: ${room.maxGuests}\n` : ''}${room.size ? `• Size: ${room.size}\n` : ''}
Please let me know the availability.`

  return `https://wa.me/${config.public.whatsappNumber}?text=${encodeURIComponent(text)}`
}

useSeoMeta({
  title: 'Our Stays & Rooms',
  description:
    'Browse comfortable mountain rooms and eco-friendly stays at Sewakunj Eco Stay in Charkhole, West Bengal. Direct WhatsApp booking with transparent nightly rates.',
  ogTitle: 'Stays & Rooms | Sewakunj Eco Stay',
  ogDescription: 'Explore rooms, amenities, and rates at Sewakunj Eco Stay in Charkhole.',
  ogUrl: 'https://sewakunj.netlify.app/rooms',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://sewakunj.netlify.app/rooms' }],
})
</script>
