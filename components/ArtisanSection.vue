<template>
  <section class="relative overflow-hidden bg-rice-50 py-24 sm:py-32">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="rounded-3xl bg-earth-800 overflow-hidden shadow-2xl lg:grid lg:grid-cols-2">
        
        <!-- Image -->
        <div class="relative h-96 lg:h-full">
          <img 
            src="/images/artisan.png" 
            alt="Nghệ nhân làm mì lâu năm" 
            class="absolute inset-0 h-full w-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-earth-900/60 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-earth-900/80"></div>
        </div>

        <!-- Content -->
        <div class="flex flex-col justify-center p-8 sm:p-16 lg:p-20" v-reveal>
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="h-12 w-12 text-straw-400 opacity-50 mb-6" viewBox="0 0 24 24">
            <path d="M14.017 21L14.017 18C14.017 16.0544 14.8398 14.2044 16.3079 12.923C17.7761 11.6417 19.6703 10.9921 21.617 10.9921L21.617 21L14.017 21ZM5.583 21L5.583 18C5.583 16.0544 6.40578 14.2044 7.87391 12.923C9.34204 11.6417 11.2362 10.9921 13.1829 10.9921L13.1829 21L5.583 21ZM4.417 10.9921L4.417 21L2 21L2 10.9921C2 8.78311 2.8057 6.67119 4.23869 5.09742C5.67169 3.52366 7.64333 2.63635 9.77143 2.63635L11.7586 2.63635L11.7586 5.63635L9.77143 5.63635C7.38286 5.63635 5.51086 7.67499 5.51086 10.0216L5.51086 10.9921L4.417 10.9921ZM12.8514 10.9921L12.8514 21L10.4343 21L10.4343 10.9921C10.4343 8.78311 11.24 6.67119 12.673 5.09742C14.106 3.52366 16.0776 2.63635 18.2057 2.63635L20.1929 2.63635L20.1929 5.63635L18.2057 5.63635C15.8171 5.63635 13.9451 7.67499 13.9451 10.0216L13.9451 10.9921L12.8514 10.9921Z"/>
          </svg>
          
          <blockquote class="font-serif text-2xl font-light italic leading-relaxed text-earth-100 sm:text-3xl opacity-0 animate-quote-reveal">
            "Sợi mì trắng thơm không chỉ là thức ăn nuôi sống con người, mà là sợi dây nối tình làng nghĩa xóm, là niềm tự hào của ông cha để lại cho con cháu."
          </blockquote>
          
          <div class="mt-8 border-t border-earth-700 pt-8 opacity-0 animate-fade-in" style="animation-delay: 1s;">
            <p class="font-serif text-xl font-bold text-gray-400">Nghệ nhân Trần Thị Mận</p>
            <p class="mt-1 text-gray-400">65 năm tuổi nghề</p>
          </div>
        </div>
        
      </div>
    </div>
  </section>
</template>
