<template>
  <div class="bg-paper min-h-screen py-14 sm:py-20">
    <div class="max-w-7xl mx-auto px-5 sm:px-8">
      <!-- Header -->
      <div class="pb-10 border-b border-forest/15 mb-12">
        <p class="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink-muted mb-2">
          Get In Touch
        </p>
        <h1 class="font-serif text-4xl sm:text-5xl font-semibold text-forest">
          Plan Your Journey to Charkhole
        </h1>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <!-- Left Info & Map -->
        <div class="lg:col-span-5 space-y-8">
          <div class="space-y-5">
            <div class="flex items-start gap-3.5">
              <MapPin class="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Address</p>
                <p class="text-sm text-forest mt-1">
                  {{ settings.address || 'Charkhole, Lulagaon Khasmahal, West Bengal 734301' }}
                </p>
              </div>
            </div>

            <div class="flex items-start gap-3.5">
              <Phone class="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Phone &amp; WhatsApp</p>
                <div class="mt-1 space-y-1">
                  <a
                    v-for="p in (settings.phones || ['9874178324', '9051441326'])"
                    :key="p"
                    :href="`tel:${p}`"
                    class="block text-sm text-forest hover:text-terracotta transition-colors"
                  >
                    +91 {{ p }}
                  </a>
                </div>
              </div>
            </div>

            <div class="flex items-start gap-3.5">
              <Mail class="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Email</p>
                <a
                  :href="`mailto:${settings.email || 'himadridaskol@gmail.com'}`"
                  class="text-sm text-forest hover:text-terracotta transition-colors mt-1 inline-block"
                >
                  {{ settings.email || 'himadridaskol@gmail.com' }}
                </a>
              </div>
            </div>
          </div>

          <div class="rounded-2xl overflow-hidden border border-forest/15 aspect-[4/3] bg-paper-dark">
            <iframe
              title="Sewakunj Eco Stay Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28353.!2d88.6!3d26.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzAwLjAiTiA4OMKwMzYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              class="w-full h-full border-0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <!-- Right Contact Form -->
        <div class="lg:col-span-7">
          <div class="bg-paper-light border border-forest/12 rounded-2xl p-7 sm:p-10">
            <h2 class="font-serif text-3xl font-semibold text-forest mb-2">Send a Message</h2>
            <p class="text-sm text-ink-muted mb-6">
              Have questions about check-in, group bookings, or travel from Siliguri / NJP? Write to us below.
            </p>

            <div
              v-if="status.message"
              :class="[
                'mb-6 px-4 py-3 rounded-xl text-sm border',
                status.ok
                  ? 'bg-moss/15 border-moss/35 text-forest'
                  : 'bg-terracotta/15 border-terracotta/35 text-terracotta-dark',
              ]"
            >
              {{ status.message }}
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                    Full Name *
                  </label>
                  <input
                    v-model="form.name"
                    type="text"
                    required
                    placeholder="Your name"
                    class="w-full px-4 py-3 rounded-lg bg-paper border border-forest/15 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    v-model="form.phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    class="w-full px-4 py-3 rounded-lg bg-paper border border-forest/15 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                  Email Address
                </label>
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="you@example.com"
                  class="w-full px-4 py-3 rounded-lg bg-paper border border-forest/15 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                  Message *
                </label>
                <textarea
                  v-model="form.message"
                  rows="4"
                  required
                  placeholder="Tell us about your preferred dates, number of guests, or any special requests..."
                  class="w-full px-4 py-3 rounded-lg bg-paper border border-forest/15 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                />
              </div>

              <button
                type="submit"
                :disabled="submitting"
                class="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-forest text-paper text-sm font-medium hover:bg-forest-deep transition-colors disabled:opacity-60"
              >
                <span>{{ submitting ? 'Sending...' : 'Send Inquiry' }}</span>
                <ArrowRight class="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-vue-next'

const { settings, submitContact } = useSewakunjData()

const form = reactive({
  name: '',
  phone: '',
  email: '',
  message: '',
})

const submitting = ref(false)
const status = reactive({ ok: false, message: '' })

async function handleSubmit() {
  submitting.value = true
  status.message = ''

  const res = await submitContact({ ...form })
  submitting.value = false

  if (res.success) {
    status.ok = true
    status.message = 'Thank you! Your inquiry has been received. We will get back to you shortly.'
    form.name = ''
    form.phone = ''
    form.email = ''
    form.message = ''
  } else {
    status.ok = false
    status.message = res.error || 'Could not send message right now. Please try WhatsApp or phone.'
  }
}

useSeoMeta({
  title: 'Contact & Directions',
  description:
    'Contact Sewakunj Eco Stay in Charkhole, Lulagaon Khasmahal, West Bengal. Call +91 9051441326 or +91 9874178324, or send a booking inquiry online.',
  ogTitle: 'Contact Us | Sewakunj Eco Stay',
  ogUrl: 'https://sewakunj.netlify.app/contact',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://sewakunj.netlify.app/contact' }],
})
</script>
