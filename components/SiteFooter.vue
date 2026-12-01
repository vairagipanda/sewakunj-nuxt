<template>
  <footer class="bg-forest text-paper/85 border-t border-forest-deep">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
      <!-- Brand -->
      <div class="md:col-span-5 space-y-4">
        <div class="flex items-center gap-3">
          <img
            :src="settings.logo || 'https://i.ibb.co/5gpdRf88/lg.png'"
            :alt="settings.siteName || 'Sewakunj Eco Stay'"
            class="h-11 w-auto object-contain rounded-md bg-paper/95 p-1"
          />
          <span class="font-sans text-base font-semibold tracking-[0.22em] text-paper uppercase">
            {{ settings.siteName || 'Sewakunj Eco Stay' }}
          </span>
        </div>
        <p class="font-serif italic text-xl text-paper/90">
          {{ settings.tagline || 'Where nature feels like home' }}
        </p>
        <p class="text-sm text-paper/65 leading-relaxed max-w-md">
          {{ settings.about }}
        </p>
      </div>

      <!-- Navigation -->
      <div class="md:col-span-3 space-y-3">
        <h3 class="text-[11px] font-sans uppercase tracking-[0.2em] text-terracotta-light font-semibold">
          Explore
        </h3>
        <ul class="space-y-2 text-sm">
          <li><NuxtLink to="/" class="hover:text-paper transition-colors">Home</NuxtLink></li>
          <li><NuxtLink to="/rooms" class="hover:text-paper transition-colors">Our Stays &amp; Rooms</NuxtLink></li>
          <li><NuxtLink to="/gallery" class="hover:text-paper transition-colors">Photo Gallery</NuxtLink></li>
          <li><NuxtLink to="/contact" class="hover:text-paper transition-colors">Contact &amp; Directions</NuxtLink></li>
          <li><NuxtLink to="/admin" class="hover:text-paper/90 text-paper/55 transition-colors">Admin Portal</NuxtLink></li>
        </ul>
      </div>

      <!-- Contact -->
      <div class="md:col-span-4 space-y-3">
        <h3 class="text-[11px] font-sans uppercase tracking-[0.2em] text-terracotta-light font-semibold">
          Visit &amp; Connect
        </h3>
        <ul class="space-y-2.5 text-sm text-paper/75">
          <li class="flex items-start gap-2.5">
            <MapPin class="w-4 h-4 text-terracotta-light shrink-0 mt-0.5" />
            <span>{{ settings.address || 'Charkhole, Lulagaon Khasmahal, West Bengal 734301' }}</span>
          </li>
          <li v-for="phone in (settings.phones || ['9874178324', '9051441326'])" :key="phone">
            <a :href="`tel:${phone}`" class="flex items-center gap-2.5 hover:text-paper transition-colors">
              <Phone class="w-4 h-4 text-terracotta-light shrink-0" />
              <span>+91 {{ phone }}</span>
            </a>
          </li>
          <li>
            <a :href="`mailto:${settings.email || 'himadridaskol@gmail.com'}`" class="flex items-center gap-2.5 hover:text-paper transition-colors">
              <Mail class="w-4 h-4 text-terracotta-light shrink-0" />
              <span>{{ settings.email || 'himadridaskol@gmail.com' }}</span>
            </a>
          </li>
        </ul>
        <div class="flex items-center gap-3 pt-2">
          <a
            :href="settings.social?.facebook || 'https://www.facebook.com/people/SEWA-KUNJ-ECO-STAY/100089893306132/'"
            target="_blank"
            rel="noopener noreferrer"
            class="px-3.5 py-1.5 rounded-full border border-paper/20 text-xs hover:bg-paper/10 transition-colors"
          >
            Facebook
          </a>
          <a
            :href="settings.social?.instagram || 'https://www.instagram.com/sewa_kunj_eco_stay'"
            target="_blank"
            rel="noopener noreferrer"
            class="px-3.5 py-1.5 rounded-full border border-paper/20 text-xs hover:bg-paper/10 transition-colors"
          >
            Instagram
          </a>
        </div>
      </div>
    </div>

    <div class="border-t border-paper/10">
      <div class="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-paper/50">
        <p>&copy; {{ new Date().getFullYear() }} Sewakunj Eco Stay. All rights reserved.</p>
        <p>
          Designed and Developed by
          <a
            href="https://abikrammondal.com"
            target="_blank"
            rel="noopener noreferrer"
            class="text-paper/80 hover:text-terracotta-light underline underline-offset-2 transition-colors"
          >
            ABikram Mondal
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Mail, MapPin, Phone } from 'lucide-vue-next'

const { settings } = useSewakunjData()
</script>
