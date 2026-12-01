<template>
  <div class="bg-paper min-h-screen py-14 sm:py-20">
    <div class="max-w-7xl mx-auto px-5 sm:px-8">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-forest/15">
        <div>
          <p class="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink-muted mb-2">
            Visual Journal
          </p>
          <h1 class="font-serif text-4xl sm:text-5xl font-semibold text-forest">
            Captured in Charkhole
          </h1>
        </div>

        <!-- Category Filters -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            @click="selectedCategory = cat"
            :class="[
              'px-4 py-1.5 rounded-full text-xs font-medium capitalize transition-colors border',
              selectedCategory === cat
                ? 'bg-forest text-paper border-forest'
                : 'bg-transparent text-ink-muted border-forest/20 hover:border-forest hover:text-forest',
            ]"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="isLoading && gallery.length === 0" class="py-20 text-center text-sm text-ink-muted">
        Loading gallery...
      </div>

      <!-- Empty -->
      <div v-else-if="filteredGallery.length === 0" class="py-20 text-center text-sm text-ink-muted">
        No photographs found in this category yet.
      </div>

      <!-- Gallery Grid -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
        <button
          v-for="item in filteredGallery"
          :key="item.id"
          type="button"
          @click="lightboxItem = item"
          class="group text-left bg-paper-light border border-forest/10 rounded-xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-terracotta"
        >
          <div class="aspect-[4/3] overflow-hidden bg-paper-dark">
            <img
              :src="item.image"
              :alt="item.title"
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div class="p-4 flex items-center justify-between">
            <h2 class="font-serif text-xl font-semibold text-forest">{{ item.title }}</h2>
            <span class="text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              {{ item.category || 'general' }}
            </span>
          </div>
        </button>
      </div>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <div
        v-if="lightboxItem"
        class="fixed inset-0 z-50 bg-forest-deep/85 backdrop-blur-sm flex items-center justify-center p-4"
        @click="lightboxItem = null"
      >
        <div class="relative max-w-4xl w-full bg-paper-light rounded-2xl overflow-hidden shadow-2xl" @click.stop>
          <button
            type="button"
            @click="lightboxItem = null"
            class="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-paper/90 text-forest flex items-center justify-center hover:bg-paper"
            aria-label="Close image preview"
          >
            <X class="w-4 h-4" />
          </button>
          <img :src="lightboxItem.image" :alt="lightboxItem.title" class="w-full max-h-[75vh] object-contain bg-forest-deep" />
          <div class="p-4 flex items-center justify-between">
            <p class="font-serif text-2xl font-semibold text-forest">{{ lightboxItem.title }}</p>
            <span class="text-xs uppercase tracking-[0.18em] text-ink-muted">{{ lightboxItem.category }}</span>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { X } from 'lucide-vue-next'
import type { GalleryItem } from '~/composables/useSewakunjApi'

const { gallery, isLoading } = useSewakunjData()
const categories = ['all', 'general', 'rooms', 'nature', 'food', 'activities']
const selectedCategory = ref('all')
const lightboxItem = ref<GalleryItem | null>(null)

const filteredGallery = computed(() => {
  if (selectedCategory.value === 'all') return gallery.value
  return gallery.value.filter(
    (g) => (g.category || 'general').toLowerCase() === selectedCategory.value
  )
})

useSeoMeta({
  title: 'Photo Gallery',
  description:
    'Explore photographs of Sewakunj Eco Stay, cozy mountain rooms, pine forests, and Himalayan views in Charkhole, West Bengal.',
  ogTitle: 'Photo Gallery | Sewakunj Eco Stay',
  ogUrl: 'https://sewakunj.netlify.app/gallery',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://sewakunj.netlify.app/gallery' }],
})
</script>
