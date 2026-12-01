<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
const { hydrateFromCache, fetchAllData } = useSewakunjData()

if (import.meta.client) {
  hydrateFromCache()
}

onMounted(() => {
  fetchAllData()
})
</script>
