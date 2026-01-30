<template>
  <section class="bg-rice-100 py-24 sm:py-32">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h2 class="font-serif text-3xl font-bold text-earth-700 sm:text-4xl">Quy Trình Làm Mì Thủ Công</h2>
        <p class="mx-auto mt-4 max-w-2xl text-lg text-earth-600">
          Mỗi sợi mì là kết tinh của sự tỉ mỉ, kiên nhẫn và bí quyết gia truyền qua nhiều thế hệ.
        </p>
      </div>

      <div class="mt-20">
        <div class="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <!-- Step 1 -->
          <div class="group relative flex flex-col items-center text-center" v-reveal>
            <div class="relative flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-lg ring-1 ring-earth-100">
              <span class="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-earth-600 text-sm font-bold text-white">1</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-10 w-10 text-earth-600">
                <path stroke-linecap="round" stroke-linejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3.251l.006.002M9.75 14.25h1m1.5 0h1m-1.5 2.25h1M9.75 16.5h1m-6 3h16.5M7.5 4.5h9m-9 3h9M3.75 4.5h16.5m-16.5 3h16.5" />
              </svg>
            </div>
            <h3 class="mt-6 font-serif text-xl font-bold text-earth-800">Chọn Gạo</h3>
            <p class="mt-2 text-sm text-earth-600">Gạo Khang Dân nguyên chất, hạt mẩy, không pha tạp.</p>
            
            <!-- Connector Line (Desktop) -->
            <div class="absolute top-12 left-full hidden h-0.5 w-full bg-earth-200 lg:block lg:w-[calc(100%-6rem)] origin-left animate-scale-x" style="animation-delay: 1s;" aria-hidden="true"></div>
          </div>

          <!-- Step 2 -->
          <div class="group relative flex flex-col items-center text-center" v-reveal="200">
            <div class="relative flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-lg ring-1 ring-earth-100">
              <span class="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-earth-600 text-sm font-bold text-white">2</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-10 w-10 text-earth-600">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </div>
            <h3 class="mt-6 font-serif text-xl font-bold text-earth-800">Ngâm & Xay</h3>
            <p class="mt-2 text-sm text-earth-600">Ngâm nước sạch 6-8 tiếng, xay bột mịn thủ công.</p>
            
             <!-- Connector Line (Desktop) -->
            <div class="absolute top-12 left-full hidden h-0.5 w-full bg-earth-200 lg:block lg:w-[calc(100%-6rem)] origin-left animate-scale-x" style="animation-delay: 1.2s;" aria-hidden="true"></div>
          </div>

          <!-- Step 3 -->
          <div class="group relative flex flex-col items-center text-center" v-reveal="400">
            <div class="relative flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-lg ring-1 ring-earth-100">
              <span class="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-earth-600 text-sm font-bold text-white">3</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-10 w-10 text-earth-600">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </div>
            <h3 class="mt-6 font-serif text-xl font-bold text-earth-800">Tráng Bánh</h3>
            <p class="mt-2 text-sm text-earth-600">Tráng mỏng trên nồi hơi, hấp chín bằng củi lửa.</p>
            
             <!-- Connector Line (Desktop) -->
            <div class="absolute top-12 left-full hidden h-0.5 w-full bg-earth-200 lg:block lg:w-[calc(100%-6rem)] origin-left animate-scale-x" style="animation-delay: 1.4s;" aria-hidden="true"></div>
          </div>

          <!-- Step 4 -->
          <div class="group relative flex flex-col items-center text-center" v-reveal="600">
            <div class="relative flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-lg ring-1 ring-earth-100">
              <span class="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-earth-600 text-sm font-bold text-white">4</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-10 w-10 text-earth-600">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
            </div>
            <h3 class="mt-6 font-serif text-xl font-bold text-earth-800">Phơi Nắng</h3>
            <p class="mt-2 text-sm text-earth-600">Phơi 1 nắng trên phên tre để bánh khô tự nhiên.</p>
            
             <!-- Connector Line (Desktop) -->
            <div class="absolute top-12 left-full hidden h-0.5 w-full bg-earth-200 lg:block lg:w-[calc(100%-6rem)] origin-left animate-scale-x" style="animation-delay: 1.6s;" aria-hidden="true"></div>
          </div>

          <!-- Step 5 -->
          <div class="group relative flex flex-col items-center text-center" v-reveal="800">
            <div class="relative flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-lg ring-1 ring-earth-100">
              <span class="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-earth-600 text-sm font-bold text-white">5</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-10 w-10 text-earth-600">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
              </svg>
            </div>
            <h3 class="mt-6 font-serif text-xl font-bold text-earth-800">Cắt Sợi</h3>
            <p class="mt-2 text-sm text-earth-600">Cắt thành sợi nhỏ, bó gọn gàng và đóng gói.</p>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>
