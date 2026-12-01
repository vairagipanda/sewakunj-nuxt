<template>
  <div>
    <!-- Signature Tactile Collage Hero -->
    <HeroCollage />

    <!-- Popular Stays & Experiences ("Places That Inspire" layout) -->
    <section class="py-16 sm:py-20 bg-paper">
      <div class="max-w-7xl mx-auto px-5 sm:px-8">
        <!-- Section Header -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p class="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink-muted mb-2">
              Curated Stays &amp; Vistas
            </p>
            <h2 class="font-serif text-4xl sm:text-5xl font-semibold text-forest tracking-tight">
              Places That Inspire
            </h2>
          </div>

          <div class="max-w-xs space-y-2">
            <p class="text-xs sm:text-[13px] text-ink-muted leading-relaxed">
              Carefully curated mountain rooms and quiet corners in the pine forests of Charkhole.
            </p>
            <NuxtLink
              to="/rooms"
              class="inline-flex items-center gap-2 text-xs font-semibold text-forest hover:text-terracotta transition-colors"
            >
              <span>View All Stays</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </NuxtLink>
          </div>
        </div>

        <!-- 4-Column Editorial Card Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          <article
            v-for="card in showcaseCards"
            :key="card.id"
            class="group flex flex-col"
          >
            <div class="aspect-square overflow-hidden bg-paper-dark mb-4 relative">
              <img
                :src="card.image"
                :alt="card.title"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                v-if="card.badge"
                class="absolute top-3 left-3 px-2.5 py-1 bg-paper/90 backdrop-blur-sm text-[10px] font-semibold uppercase tracking-[0.16em] text-forest"
              >
                {{ card.badge }}
              </span>
            </div>

            <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted mb-1">
              {{ card.eyebrow }}
            </p>
            <h3 class="font-serif text-2xl font-semibold text-forest mb-1">
              {{ card.title }}
            </h3>
            <p class="text-[10.5px] uppercase tracking-[0.14em] text-ink-subtle mb-4 line-clamp-1">
              {{ card.subtitle }}
            </p>

            <div class="mt-auto">
              <button
                v-if="card.isRoom"
                type="button"
                @click="open(card.title)"
                class="w-8 h-8 rounded-full border border-forest/35 flex items-center justify-center text-forest hover:bg-forest hover:text-paper transition-colors"
                :aria-label="`Inquire about ${card.title}`"
              >
                <ArrowRight class="w-3.5 h-3.5" />
              </button>
              <NuxtLink
                v-else
                :to="card.to || '/gallery'"
                class="w-8 h-8 rounded-full border border-forest/35 inline-flex items-center justify-center text-forest hover:bg-forest hover:text-paper transition-colors"
                :aria-label="`Explore ${card.title}`"
              >
                <ArrowRight class="w-3.5 h-3.5" />
              </NuxtLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Guest Stories (Live Testimonials from Backend) -->
    <section v-if="testimonials.length > 0" class="py-16 sm:py-20 bg-paper-light border-t border-forest/10">
      <div class="max-w-5xl mx-auto px-5 sm:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p class="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink-muted mb-2">
              Guest Reflections
            </p>
            <h2 class="font-serif text-3xl sm:text-4xl font-semibold text-forest">
              Stories From the Hills
            </h2>
          </div>

          <div v-if="testimonials.length > 1" class="flex items-center gap-2">
            <button
              type="button"
              @click="prevTestimonial"
              class="w-9 h-9 rounded-full border border-forest/25 flex items-center justify-center text-forest hover:bg-forest hover:text-paper transition-colors"
              aria-label="Previous testimonial"
            >
              <ArrowLeft class="w-4 h-4" />
            </button>
            <button
              type="button"
              @click="nextTestimonial"
              class="w-9 h-9 rounded-full border border-forest/25 flex items-center justify-center text-forest hover:bg-forest hover:text-paper transition-colors"
              aria-label="Next testimonial"
            >
              <ArrowRight class="w-4 h-4" />
            </button>
          </div>
        </div>

        <div class="bg-paper border border-forest/12 p-8 sm:p-10 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <img
            v-if="activeTestimonial.avatar"
            :src="activeTestimonial.avatar"
            :alt="activeTestimonial.name"
            class="w-16 h-16 rounded-full object-cover border border-forest/15 shrink-0"
          />
          <div class="space-y-3">
            <div class="flex items-center gap-1 text-terracotta">
              <Star
                v-for="n in (activeTestimonial.rating || 5)"
                :key="n"
                class="w-3.5 h-3.5 fill-current"
              />
            </div>
            <blockquote class="font-serif italic text-2xl sm:text-3xl text-forest leading-snug">
              “{{ activeTestimonial.text }}”
            </blockquote>
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              {{ activeTestimonial.name }} · {{ activeTestimonial.location }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom Values & Circular Stamp Strip -->
    <ValuesStrip />
  </div>
</template>

<script setup lang="ts">
import { ArrowLeft, ArrowRight, Star } from 'lucide-vue-next'

const { rooms, gallery, testimonials } = useSewakunjData()
const { open } = useBookingModal()

const activeIdx = ref(0)
const activeTestimonial = computed(
  () => testimonials.value[activeIdx.value] || testimonials.value[0]
)

function nextTestimonial() {
  if (!testimonials.value.length) return
  activeIdx.value = (activeIdx.value + 1) % testimonials.value.length
}

function prevTestimonial() {
  if (!testimonials.value.length) return
  activeIdx.value = (activeIdx.value - 1 + testimonials.value.length) % testimonials.value.length
}

const curatedHighlights = [
  {
    id: 'charkhole-sunrise',
    eyebrow: 'CHARKHOLE · 5,500 FT',
    title: 'Kanchenjunga Sunrise',
    subtitle: 'PANORAMIC PEAKS, MISTY MORNINGS',
    image:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
    badge: '',
    isRoom: false,
    to: '/gallery',
  },
  {
    id: 'pine-trails',
    eyebrow: 'LULAGAON FOREST',
    title: 'Pine & Oak Trails',
    subtitle: 'QUIET WALKS, BIRDSONG, FRESH AIR',
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1000&auto=format&fit=crop',
    badge: '',
    isRoom: false,
    to: '/gallery',
  },
  {
    id: 'local-kitchen',
    eyebrow: 'ORGANIC HOSPITALITY',
    title: 'Home-Cooked Meals',
    subtitle: 'LOCAL FLAVOURS, WARM HEARTH',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop',
    badge: '',
    isRoom: false,
    to: '/contact',
  },
]

const showcaseCards = computed(() => {
  const roomCards = rooms.value.slice(0, 4).map((r) => ({
    id: r.id,
    eyebrow: `₹${r.price} / ${r.priceUnit || 'NIGHT'}`,
    title: r.name,
    subtitle: (r.amenities && r.amenities.length ? r.amenities.join(', ') : r.description) || 'COZY MOUNTAIN STAY',
    image: r.image,
    badge: r.badge || 'Stay',
    isRoom: true,
    to: '/rooms',
  }))

  if (roomCards.length >= 4) return roomCards

  const galleryFill = gallery.value.slice(0, Math.max(0, 4 - roomCards.length)).map((g) => ({
    id: g.id,
    eyebrow: (g.category || 'CHARKHOLE').toUpperCase(),
    title: g.title,
    subtitle: 'SEWAKUNJ ECO STAY MOMENTS',
    image: g.image,
    badge: '',
    isRoom: false,
    to: '/gallery',
  }))

  const combined = [...roomCards, ...galleryFill]
  if (combined.length >= 4) return combined.slice(0, 4)

  return [...combined, ...curatedHighlights].slice(0, 4)
})

useSeoMeta({
  title: 'Mountain Retreat in Charkhole, West Bengal',
  description:
    'Sewakunj Eco Stay is a serene mountain homestay in Charkhole, Lulagaon Khasmahal, West Bengal. Experience pine forests, Kanchenjunga views, and warm local hospitality.',
  keywords:
    'Sewakunj Eco Stay, Charkhole homestay, Kalimpong eco stay, Lulagaon Khasmahal resort, West Bengal mountain retreat, Kanchenjunga view homestay',
  ogTitle: 'Sewakunj Eco Stay — Mountain Retreat in Charkhole',
  ogDescription:
    'A deeper way to unwind in the hills of Charkhole. Book eco-conscious stays with panoramic mountain views and home-cooked meals.',
  ogType: 'website',
  ogUrl: 'https://sewakunj.netlify.app/',
  ogImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop',
  twitterCard: 'summary_large_image',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://sewakunj.netlify.app/' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LodgingBusiness',
        name: 'Sewakunj Eco Stay',
        description:
          'Eco-friendly mountain homestay in Charkhole, Lulagaon Khasmahal, West Bengal offering comfortable rooms and authentic Himalayan hospitality.',
        url: 'https://sewakunj.netlify.app',
        telephone: '+91-9051441326',
        email: 'himadridaskol@gmail.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Charkhole, Lulagaon Khasmahal',
          addressLocality: 'Kalimpong',
          addressRegion: 'West Bengal',
          postalCode: '734301',
          addressCountry: 'IN',
        },
        priceRange: '₹1200 - ₹3500',
      }),
    },
  ],
})
</script>
