<template>
  <section id="story-section" class="relative overflow-hidden bg-rice-50 py-24 sm:py-32">
    <div class="absolute top-0 right-0 -mr-20 -mt-20 h-[500px] w-[500px] rounded-full bg-straw-100/30 blur-3xl"></div>
    <div class="absolute bottom-0 left-0 -ml-20 -mb-20 h-[500px] w-[500px] rounded-full bg-leaf-100/30 blur-3xl"></div>

    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
        
        <!-- Text Content -->
        <div class="order-2 lg:order-1" v-reveal>
          <h2 class="font-serif text-3xl font-bold text-earth-700 sm:text-4xl md:text-5xl">
            Khi hạt gạo hóa thành nỗi nhớ
          </h2>
          <div class="mt-6 flex items-center gap-4">
            <div class="h-px w-0 bg-earth-400 animate-scale-x" style="animation-delay: 0.5s;"></div>
            <span class="font-serif text-lg italic text-earth-500">Chuyện làng nghề</span>
          </div>
          
          <div class="prose prose-lg mt-8 text-earth-600">
            <p>
              Về với làng quê, nơi khói lam chiều vương vấn trên mái rạ, tiếng chày giã gạo nhịp nhàng vọng lại từ ký ức xa xưa.
              Mì gạo quê tôi ra đời từ những hạt gạo trắng ngần, được chắt chiu từ phù sa sông mẹ và giọt mồ hôi của người nông dân một nắng hai sương.
            </p>
            <p class="mt-4">
              Không máy móc hiện đại, không hóa chất bảo quản, chỉ có bàn tay cần mẫn của các bà, các mẹ. 
              Gạo được ngâm kỹ, xay bột nước, tráng trên nồi hơi nghi ngút khói, rồi phơi mình dưới cái nắng vàng rượm của miền quê.
            </p>
            <p class="mt-4">
              Từng sợi mì mỏng manh mà dai ngon, trắng trong mà đậm đà, gói ghém cả một bầu trời thương nhớ. 
              Đó không chỉ là món ăn, mà là tấm lòng, là sự gửi gắm bình yên đến mọi nhà.
            </p>
          </div>

          <div class="mt-10">
            <div class="flex items-center gap-4 text-earth-600">
              <span class="flex h-12 w-12 items-center justify-center rounded-full bg-leaf-100 text-leaf-600 transition-transform duration-500 hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-6 w-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </span>
              <div>
                <p class="font-serif font-bold text-earth-800">50+ Năm</p>
                <p class="text-sm">Gìn giữ nghề truyền thống</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Image Content -->
        <div class="order-1 lg:order-2" v-reveal="300">
          <div class="relative mx-auto w-full max-w-[500px] lg:max-w-none">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl bg-earth-100 shadow-xl group">
              <img 
                src="/images/story.png" 
                alt="Đôi bàn tay người thợ làm mì thủ công" 
                class="h-full w-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
              />
              <div class="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10"></div>
            </div>
            
            <!-- Decor card -->
            <div class="absolute -bottom-10 -left-10 z-10 hidden rounded-lg bg-white p-6 shadow-xl lg:block" v-reveal="600">
              <p class="font-serif text-xl italic text-earth-600">"Làm mì là giữ cái tâm trong sáng như hạt gạo."</p>
              <p class="mt-2 text-right text-sm font-bold text-earth-400">— Bà Tư, Nghệ nhân</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
</script>
