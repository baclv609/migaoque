<template>
  <section class="bg-rice-50 py-24 sm:py-32 border-t border-earth-200">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h2 class="font-serif text-3xl font-bold text-earth-800 sm:text-4xl">Ghé Thăm Làng Nghề</h2>
        <p class="mt-4 text-earth-600">Chúng tôi luôn mở rộng cửa đón chào quý khách về thăm quan và thưởng thức hương vị quê hương.</p>
      </div>

      <div class="mt-16 grid gap-8 md:grid-cols-3" v-reveal>
        
        <!-- Address -->
        <div class="flex flex-col items-center text-center p-6 rounded-2xl bg-white shadow-sm ring-1 ring-earth-100">
          <div class="flex h-12 w-12 items-center justify-center rounded-full bg-earth-100 text-earth-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-6 w-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
          </div>
          <h3 class="mt-4 font-serif text-lg font-bold text-earth-800">Địa Chỉ</h3>
          <p class="mt-2 text-earth-600">Xóm 4, Làng Mỹ Trạch<br>Huyện Triệu Sơn, Thanh Hóa</p>
        </div>

        <!-- Phone -->
        <div class="flex flex-col items-center text-center p-6 rounded-2xl bg-white shadow-sm ring-1 ring-earth-100">
          <div class="flex h-12 w-12 items-center justify-center rounded-full bg-earth-100 text-earth-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-6 w-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 6.75z" />
            </svg>
          </div>
          <h3 class="mt-4 font-serif text-lg font-bold text-earth-800">Liên Hệ</h3>
          <p class="mt-2 text-earth-600 font-medium">0968 123 456 (Cô Mận)</p>
          <p class="text-sm text-earth-500">Zalo: 0968 123 456</p>
        </div>

        <!-- Social -->
        <div class="flex flex-col items-center text-center p-6 rounded-2xl bg-white shadow-sm ring-1 ring-earth-100">
          <div class="flex h-12 w-12 items-center justify-center rounded-full bg-earth-100 text-earth-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-6 w-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
          </div>
          <h3 class="mt-4 font-serif text-lg font-bold text-earth-800">Kết Nối</h3>
          <div class="mt-2 flex gap-4">
            <a href="#" class="text-earth-600 hover:text-earth-800 underline">Facebook</a>
            <a href="#" class="text-earth-600 hover:text-earth-800 underline">Tiktok</a>
          </div>
        </div>

      </div>

      <div class="mt-16 border-t border-earth-200 pt-8 text-center">
        <p class="text-sm text-earth-500">
          &copy; 2024 Mì Gạo Quê. Giữ gìn tinh hoa làng nghề Việt.
        </p>
      </div>
    </div>
  </section>
</template>
