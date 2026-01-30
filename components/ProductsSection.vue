<template>
  <section class="py-24 sm:py-32">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 class="text-center font-serif text-3xl font-bold text-earth-700 sm:text-4xl mb-16">Quà Quê Gửi Người Phố</h2>

      <!-- Product 1: Mì Gạo Khô -->
      <div class="group mb-24 grid gap-12 lg:grid-cols-2 lg:items-center">
        <div class="relative overflow-hidden rounded-2xl bg-earth-100 shadow-lg lg:order-1" v-reveal>
          <img 
            src="/images/product-main.png" 
            alt="Mì gạo khô truyền thống" 
            class="h-[400px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div class="lg:order-2" v-reveal="200">
          <h3 class="font-serif text-2xl font-bold text-earth-800">Mì Gạo Khô Truyền Thống</h3>
          <p class="mt-4 text-lg text-earth-600">
            Sợi mì được phơi đủ nắng, khô giòn tự nhiên. Khi nấu chín vẫn giữ được độ dai, thơm mùi gạo mới. 
            Thích hợp cho bữa sáng nhanh gọn hoặc làm quà biếu đi xa.
          </p>
          <ul class="mt-6 list-disc space-y-2 pl-5 text-earth-600">
            <li>Thành phần: 100% Gạo tẻ Khang Dân</li>
            <li>Bảo quản: Nơi khô ráo, thoáng mát (3-6 tháng)</li>
            <li>Cách dùng: Rửa sạch, luộc sôi 2-3 phút</li>
          </ul>
        </div>
      </div>

      <!-- Product 2: Mì Gạo Tươi -->
      <div class="group mb-24 grid gap-12 lg:grid-cols-2 lg:items-center">
         <div class="lg:order-1" v-reveal>
          <h3 class="font-serif text-2xl font-bold text-earth-800">Mì Gạo Tươi Trong Ngày</h3>
          <p class="mt-4 text-lg text-earth-600">
            Mì tươi được làm và bán ngay trong ngày, giữ nguyên độ mềm mượt và vị ngọt thanh khiết của gạo.
            Món ăn dân dã, gắng bó với biết bao thệ hệ người dân quê tôi.
          </p>
           <ul class="mt-6 list-disc space-y-2 pl-5 text-earth-600">
            <li>Thành phần: Gạo, nước tinh khiết</li>
            <li>Bảo quản: Ngăn mát tủ lạnh (1-2 ngày)</li>
            <li>Cách dùng: Nhúng lẩu, nấu bún riêu, xào mềm</li>
          </ul>
        </div>
        <div class="relative overflow-hidden rounded-2xl bg-earth-100 shadow-lg lg:order-2" v-reveal="200">
          <img 
            src="/images/product-fresh.png" 
            alt="Mì gạo tươi" 
            class="h-[400px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </div>

      <!-- Product 3: Bộ Quà Tặng -->
      <div class="group grid gap-12 lg:grid-cols-2 lg:items-center">
        <div class="relative overflow-hidden rounded-2xl bg-earth-100 shadow-lg lg:order-1" v-reveal>
          <img 
            src="/images/product-gift.png" 
            alt="Bộ quà tặng mì gạo quê" 
            class="h-[400px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div class="lg:order-2" v-reveal="200">
          <h3 class="font-serif text-2xl font-bold text-earth-800">Bộ Quà "Hồn Quê"</h3>
          <p class="mt-4 text-lg text-earth-600">
            Gói trọn tình quê trong hộp quà mộc mạc. Mì được bó lạc, bọc giấy kraft thủ công. 
            Món quà ý nghĩa, chân thành dành tặng người thân, đối tác trân quý giá trị truyền thống.
          </p>
           <ul class="mt-6 list-disc space-y-2 pl-5 text-earth-600">
            <li>Bao gồm: 2kg Mì khô, Sốt tương quê</li>
            <li>Đóng gói: Hộp giấy craft, dây thừng, thẻ bài</li>
            <li>Ý nghĩa: Lời chúc bình an, sung túc</li>
          </ul>
        </div>
      </div>

    </div>
  </section>
</template>
