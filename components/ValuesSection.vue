<template>
  <section class="bg-earth-50 py-24 sm:py-32">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        
        <!-- Value 1 -->
        <div class="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg" v-reveal>
          <div class="absolute top-0 right-0 -mr-8 -mt-8 h-24 w-24 rounded-full bg-straw-100 transition-transform duration-500 group-hover:scale-150"></div>
          <div class="relative">
            <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-straw-50 text-straw-600">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-6 w-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
            </div>
            <h3 class="mt-4 font-serif text-xl font-bold text-earth-800">Gạo Quê Nguyên Chất</h3>
            <p class="mt-2 text-sm text-earth-600">Tuyển chọn từ những giống gạo địa phương ngon nhất, giữ trọn hương vị đồng quê.</p>
          </div>
        </div>

        <!-- Value 2 -->
        <div class="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg" v-reveal="200">
          <div class="absolute top-0 right-0 -mr-8 -mt-8 h-24 w-24 rounded-full bg-rice-100 transition-transform duration-500 group-hover:scale-150"></div>
          <div class="relative">
             <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-rice-50 text-earth-400">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-6 w-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
            </div>
            <h3 class="mt-4 font-serif text-xl font-bold text-earth-800">Phơi Nắng Tự Nhiên</h3>
            <p class="mt-2 text-sm text-earth-600">Hong khô bằng gió và nắng trời, giúp sợi mì dai ngon mà không cần hàn the.</p>
          </div>
        </div>

        <!-- Value 3 -->
        <div class="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg" v-reveal="400">
          <div class="absolute top-0 right-0 -mr-8 -mt-8 h-24 w-24 rounded-full bg-leaf-100 transition-transform duration-500 group-hover:scale-150"></div>
          <div class="relative">
            <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-leaf-50 text-leaf-600">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-6 w-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
              </svg>
            </div>
            <h3 class="mt-4 font-serif text-xl font-bold text-earth-800">Không Phụ Gia</h3>
            <p class="mt-2 text-sm text-earth-600">Cam kết 3 không: Không chất tẩy trắng, không hàn the, không chất bảo quản.</p>
          </div>
        </div>

        <!-- Value 4 -->
        <div class="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg" v-reveal="600">
          <div class="absolute top-0 right-0 -mr-8 -mt-8 h-24 w-24 rounded-full bg-earth-200 transition-transform duration-500 group-hover:scale-150"></div>
          <div class="relative">
             <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-earth-50 text-earth-600">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-6 w-6">
                 <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
               </svg>
            </div>
            <h3 class="mt-4 font-serif text-xl font-bold text-earth-800">Làm Thủ Công</h3>
            <p class="mt-2 text-sm text-earth-600">Được làm hoàn toàn bằng tay bởi những nghệ nhân lành nghề lâu năm.</p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
