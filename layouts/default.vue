<template>
  <div class="min-h-screen flex flex-col bg-paper text-forest">
    <SiteHeader />
    <main class="flex-1">
      <slot />
    </main>
    <SiteFooter />
    <BookingModal />
  </div>
</template>
