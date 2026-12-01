<template>
  <section class="relative overflow-hidden bg-paper pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 relative">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        <!-- Left Editorial Copy -->
        <div class="lg:col-span-5 relative z-20 space-y-6">
          <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-muted leading-relaxed">
            Explore a more<br />meaningful way
          </p>

          <h1 class="font-serif text-[3.25rem] sm:text-[4.25rem] lg:text-[4.75rem] font-semibold text-forest leading-[0.94] tracking-[-0.015em]">
            A Deeper<br />Way to<br />Unwind
          </h1>

          <p class="text-sm sm:text-[15px] text-ink-muted leading-relaxed max-w-xs">
            Pine-scented mornings in Charkhole. Warm local hospitality. A quieter tomorrow.
          </p>

          <div class="pt-1 flex flex-wrap items-center gap-3">
            <NuxtLink
              to="/rooms"
              class="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-forest text-paper text-xs sm:text-[13px] font-medium tracking-wide hover:bg-forest-deep transition-all shadow-sm hover:shadow"
            >
              <span>Explore All Stays</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </NuxtLink>

            <button
              type="button"
              @click="open()"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-forest/25 text-forest text-xs sm:text-[13px] font-medium hover:bg-forest/5 transition-colors"
            >
              <span>Book Direct</span>
            </button>
          </div>

          <!-- Chapter indicator matching reference -->
          <div class="pt-6 sm:pt-8 space-y-2.5 max-w-[140px]">
            <div class="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-forest">
              <span>01</span>
              <span class="text-ink-subtle">/</span>
              <span class="text-ink-subtle">03</span>
            </div>
            <div class="h-[1px] w-full bg-forest/20 relative">
              <div class="h-[1.5px] w-1/3 bg-terracotta absolute left-0 top-0" />
            </div>
          </div>
        </div>

        <!-- Right Tactile Torn-Paper Collage -->
        <div class="lg:col-span-7 relative min-h-[380px] sm:min-h-[470px] lg:min-h-[530px] flex items-center justify-center">
          <!-- Top-right vertical micro-list -->
          <div class="hidden sm:block absolute top-2 right-2 z-30 text-left">
            <ul class="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-ink-muted space-y-0.5 leading-tight">
              <li>Nature</li>
              <li>Hills</li>
              <li>People</li>
              <li>A Brighter</li>
              <li>Tomorrow</li>
            </ul>
            <div class="w-8 h-[1px] bg-forest/30 mt-2.5" />
          </div>

          <!-- Terracotta Sun Circle -->
          <div
            class="absolute top-2 sm:top-4 left-1/2 -translate-x-[38%] w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-terracotta shadow-inner overflow-hidden z-0"
            aria-hidden="true"
          >
            <div class="w-full h-full paper-grain opacity-70" />
          </div>

          <!-- Handwritten Script Accent -->
          <div
            class="hidden sm:block absolute top-[20%] right-3 lg:right-6 z-30 -rotate-12 pointer-events-none select-none text-right bg-paper/75 backdrop-blur-[2px] px-2.5 py-1 rounded-lg"
          >
            <span class="font-script text-2xl sm:text-[1.7rem] text-forest leading-none block">
              More Than<br />A Homestay
            </span>
          </div>

          <!-- Layered Torn-Paper Collage Frame -->
          <div class="relative z-10 w-full max-w-[640px] aspect-[4/3] sm:aspect-[16/12]">
            <svg viewBox="0 0 800 600" class="w-full h-full drop-shadow-sm" role="img" aria-label="Charkhole mountain landscape framed in torn paper collage">
              <defs>
                <!-- Torn-edge photo mask -->
                <clipPath id="tornVistaClip">
                  <path
                    d="M 40 315 L 95 280 L 145 292 L 210 248 L 265 256 L 340 205 L 405 215 L 485 162 L 560 175 L 645 128 L 725 140 L 790 102 L 790 435 L 720 468 L 650 448 L 575 492 L 495 470 L 415 510 L 330 482 L 245 505 L 175 462 L 95 475 L 35 430 Z"
                  />
                </clipPath>
              </defs>

              <!-- Deep Forest Torn Stratum (upper diagonal) -->
              <path
                d="M 110 275 L 175 235 L 240 245 L 325 190 L 395 202 L 485 142 L 565 156 L 660 102 L 750 112 L 800 82 L 800 185 L 725 220 L 635 208 L 555 255 L 470 245 L 385 295 L 300 282 L 220 330 L 135 315 Z"
                fill="#1F2B24"
              />

              <!-- Cream Torn Paper Edge separating forest & photo -->
              <path
                d="M 140 250 L 210 212 L 280 222 L 365 170 L 440 182 L 530 125 L 615 138 L 705 88 L 785 96 L 785 112 L 700 105 L 610 154 L 525 142 L 435 198 L 360 186 L 275 238 L 205 228 L 135 266 Z"
                fill="#F2EDE4"
              />

              <!-- Terracotta Torn Accent Strip -->
              <path
                d="M 245 305 L 315 262 L 385 274 L 465 218 L 515 228 L 495 275 L 420 315 L 345 305 L 275 345 Z"
                fill="#C46D45"
              />

              <!-- Mountain Landscape Photo inside Torn Mask -->
              <image
                href="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop"
                x="30"
                y="95"
                width="765"
                height="430"
                preserveAspectRatio="xMidYMid slice"
                clip-path="url(#tornVistaClip)"
              />

              <!-- Foreground Olive Moss Torn Stratum (bottom-left) -->
              <path
                d="M 0 395 L 65 375 L 135 398 L 215 372 L 290 415 L 375 395 L 455 445 L 525 432 L 595 485 L 515 545 L 395 535 L 270 570 L 150 530 L 35 555 L 0 510 Z"
                fill="#737A5D"
              />

              <!-- Foreground Cream Torn Paper Overlay -->
              <path
                d="M 65 365 L 145 345 L 220 375 L 305 352 L 385 405 L 465 390 L 545 450 L 625 438 L 690 492 L 605 555 L 485 520 L 390 555 L 295 498 L 205 520 L 125 455 L 55 470 Z"
                fill="#F2EDE4"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'

const { open } = useBookingModal()
</script>
