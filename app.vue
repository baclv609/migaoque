<template>
  <div class="bg-rice-50 font-sans selection:bg-earth-200 selection:text-earth-900">
    <!-- Navigation (Simple Overlay) -->
    <nav class="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300" :class="{ 'bg-white/90 shadow-sm backdrop-blur-md': isScrolled }">
      <div class="font-serif text-2xl font-bold text-earth-800">Mì Gạo Bác Lê</div>
      <button class="rounded-full bg-earth-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-earth-700">
        Đặt Hàng
      </button>
    </nav>

    <!-- Sections -->
    <main>
      <HeroSection />
      <StorySection />
      <ProcessSection />
      <ValuesSection />
      <ProductsSection />
      <ArtisanSection />
      <ContactSection />
    </main>
  </div>
</template>

<script setup>
const isScrolled = ref(false)

onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 50
  })
})
</script>
