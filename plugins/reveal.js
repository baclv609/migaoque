export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    mounted(el, binding) {
      // Base styles for hidden state
      el.style.opacity = '0'
      el.style.transform = 'translateY(16px)'
      el.style.transition = 'opacity 1s ease-out, transform 1s ease-out'
      
      // Delay handling from binding value (v-reveal="200")
      if (binding.value) {
        el.style.transitionDelay = `${binding.value}ms`
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
            observer.unobserve(el)
          }
        })
      }, {
        threshold: 0.15,
        rootMargin: '50px'
      })

      observer.observe(el)
    }
  })
})
