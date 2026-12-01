<template>
  <section class="border-t border-forest/15 bg-paper">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
      <!-- Left tagline -->
      <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest leading-relaxed max-w-[200px]">
        A kinder way<br />to explore the hills.
      </p>

      <!-- Center 3 pillars -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 flex-1 w-full lg:max-w-2xl">
        <div class="flex items-center gap-3 sm:px-6">
          <Leaf class="w-5 h-5 text-forest/80 shrink-0" stroke-width="1.5" />
          <span class="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted leading-snug">
            Sustainable<br />Eco Stay
          </span>
        </div>

        <div class="flex items-center gap-3 sm:px-6 sm:border-l sm:border-forest/15">
          <Users class="w-5 h-5 text-forest/80 shrink-0" stroke-width="1.5" />
          <span class="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted leading-snug">
            Warm Local<br />Hospitality
          </span>
        </div>

        <div class="flex items-center gap-3 sm:px-6 sm:border-l sm:border-forest/15">
          <Mountain class="w-5 h-5 text-forest/80 shrink-0" stroke-width="1.5" />
          <span class="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted leading-snug">
            Real Hill<br />Experiences
          </span>
        </div>
      </div>

      <!-- Right circular stamp matching reference -->
      <div class="relative w-24 h-24 shrink-0 flex items-center justify-center self-end lg:self-auto" aria-hidden="true">
        <svg class="w-full h-full animate-spin-slow text-forest/75" viewBox="0 0 100 100">
          <defs>
            <path
              id="stampCircle"
              d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
            />
          </defs>
          <text class="text-[6.4px] uppercase tracking-[0.13em] fill-current font-semibold">
            <textPath href="#stampCircle" startOffset="2%">
              TRAVEL LIGHTER • LEAVE A BRIGHTER TOMORROW •
            </textPath>
          </text>
        </svg>
        <Leaf class="w-5 h-5 text-forest absolute" stroke-width="1.5" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Leaf, Mountain, Users } from 'lucide-vue-next'
</script>
