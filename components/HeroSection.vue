<template>
  <section class="relative h-screen min-h-[600px] w-full overflow-hidden bg-earth-900">
    <!-- Background Slideshow -->
    <div class="absolute inset-0 z-0">
      <transition-group name="fade-slow" tag="div" class="h-full w-full">
        <div 
          v-for="(image, index) in images" 
          :key="image"
          v-show="currentImageIndex === index"
          class="absolute inset-0 h-full w-full"
        >
          <img 
            :src="image" 
            alt="Mì gạo quê hương" 
            class="h-full w-full object-cover object-center opacity-60 mix-blend-overlay transition-transform duration-[10000ms] ease-linear will-change-transform"
            :class="{ 'scale-110': currentImageIndex === index }"
          />
        </div>
      </transition-group>
      <!-- Gradient Overlays -->
      <div class="absolute inset-0 bg-black/20 mix-blend-multiply"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-earth-700/80"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
      <h1 class="font-serif text-hero font-bold text-rice-50 drop-shadow-lg sm:text-display opacity-0 animate-slide-up" style="animation-delay: 0.3s;">
        Vị Quê Trong Từng Sợi Mì
      </h1>
      
      <p class="mt-6 max-w-2xl font-serif text-xl italic text-rice-100 drop-shadow-md sm:text-2xl opacity-0 animate-slide-up" style="animation-delay: 0.8s;">
        "Gìn giữ hồn quê qua từng mẻ bánh, gửi trọn yêu thương trong mỗi bữa ăn."
      </p>

      <div class="mt-10 opacity-0 animate-slide-up" style="animation-delay: 1.2s;">
        <button 
          @click="scrollToStory"
          class="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-rice-50/10 px-8 py-3 ring-1 ring-rice-50/30 backdrop-blur-sm transition-all duration-500 hover:bg-rice-50/20 hover:ring-rice-50/50"
        >
          <span class="font-serif text-lg font-medium tracking-wide text-rice-50">Khám phá câu chuyện</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-5 w-5 rotate-90 transition-transform duration-500 group-hover:translate-y-1">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer opacity-70 transition-opacity hover:opacity-100" @click="scrollToStory">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-8 w-8 text-rice-50">
        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
      </svg>
    </div>
  </section>
</template>

<script setup>
const images = [
  '/images/hero-1.png', // Sân phơi (Existing)
  '/images/hero-2.png', // Bún riêu (New)
  '/images/hero-3.png', // Mì xào (New)
  '/images/hero-4.png', // Mì trong rổ (New)
  '/images/hero-5.png', // Mì gà (New)
]

const currentImageIndex = ref(0)
let timer = null

const scrollToStory = () => {
  const storySection = document.getElementById('story-section')
  if (storySection) {
    storySection.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  // Start slideshow
  timer = setInterval(() => {
    currentImageIndex.value = (currentImageIndex.value + 1) % images.length
  }, 3000) // Slower interval for peaceful vibe
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
/* Slow fade transition */
.fade-slow-enter-active,
.fade-slow-leave-active {
  transition: opacity 2500ms ease-in-out;
}

.fade-slow-enter-from,
.fade-slow-leave-to {
  opacity: 0;
}
</style>
