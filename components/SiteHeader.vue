<template>
  <header class="sticky top-0 z-40 bg-paper/90 backdrop-blur-md border-b border-forest/10">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
      <!-- Brand -->
      <NuxtLink to="/" class="flex items-center gap-3 group" aria-label="Sewakunj Eco Stay Home">
        <img
          :src="settings.logo || 'https://i.ibb.co/5gpdRf88/lg.png'"
          :alt="settings.siteName || 'Sewakunj Eco Stay'"
          class="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <div class="flex flex-col items-start leading-tight">
          <span class="font-sans text-base sm:text-lg font-semibold tracking-[0.22em] text-forest uppercase">
            Sewakunj
          </span>
          <span class="text-[9px] tracking-[0.2em] text-ink-muted uppercase mt-0.5">
            Eco Stay · Charkhole
          </span>
        </div>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-8 text-[13px] font-medium text-ink-muted" aria-label="Primary">
        <NuxtLink
          v-for="item in navLinks"
          :key="item.to"
          :to="item.to"
          class="transition-colors hover:text-forest relative py-1"
          active-class="text-forest font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-terracotta"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <!-- Right Actions -->
      <div class="flex items-center gap-3">
        <NuxtLink
          to="/rooms"
          class="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full text-forest/80 hover:text-forest hover:bg-forest/5 transition-colors"
          aria-label="Browse stays"
        >
          <Search class="w-4 h-4" />
        </NuxtLink>

        <button
          type="button"
          @click="open()"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-paper text-xs sm:text-[13px] font-medium tracking-wide hover:bg-forest-deep transition-all shadow-sm hover:shadow"
        >
          <span>Plan Your Stay</span>
          <ArrowRight class="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          @click="mobileOpen = !mobileOpen"
          class="md:hidden p-2 rounded-lg text-forest hover:bg-forest/5 transition-colors"
          :aria-expanded="mobileOpen"
          aria-label="Toggle navigation menu"
        >
          <X v-if="mobileOpen" class="w-5 h-5" />
          <Menu v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Mobile Drawer -->
    <div v-if="mobileOpen" class="md:hidden bg-paper-light border-t border-forest/10 px-6 py-5 space-y-3">
      <NuxtLink
        v-for="item in navLinks"
        :key="item.to"
        :to="item.to"
        @click="mobileOpen = false"
        class="block py-2 text-sm font-medium text-forest/80 hover:text-forest"
        active-class="text-terracotta font-semibold"
      >
        {{ item.label }}
      </NuxtLink>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ArrowRight, Menu, Search, X } from 'lucide-vue-next'

const { settings } = useSewakunjData()
const { open } = useBookingModal()
const mobileOpen = ref(false)

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Stays', to: '/rooms' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]
</script>
