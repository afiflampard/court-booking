<script setup>
import Navbar from '../../components/Navbar.vue';
import Footer from '../../components/Footer.vue';
import { ref } from 'vue'

const venue = ref({
  name: 'GOR Basket Amungrogo',
  rating: 4.50,
  location: 'Semaki, Umbulharjo, Yogyakarta',
  price: 45000,
  description: 'Lapangan Basket yang Bersih, Kekinian, Adem dan lahan parkir luas.',
  facilities: [
    { name: 'Musholla', icon: '🏠' },
    { name: 'Parkir Luas', icon: '🅿️' },
    { name: 'Toilet', icon: '🚽' },
    { name: 'Mini Market', icon: '🛒' }
  ],
  images: [
    'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800',
    'https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=400    ',
    'https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=400'
  ],
  reviews: [
    { name: 'Yuza Nugrahidta', rating: 5.0, date: '20 September 2023', comment: 'Tempat masih baru, bersih dan rapi. Mantapp', avatar: 'YN' },
    { name: 'Akmal Furkon', rating: 4.7, date: '28 September 2023', comment: 'Mantap lapangannya', avatar: 'AF' }
  ]
})

const selectedDate = ref('2 Okt')
const dates = [
  { day: 'Min', date: '1 Okt' },
  { day: 'Sen', date: '2 Okt' },
  { day: 'Sel', date: '3 Okt' },
  { day: 'Rab', date: '4 Okt' },
  { day: 'kam', date: '5 Okt' },
  { day: 'Jum', date: '6 Okt' },
  { day: 'Sab', date: '7 Okt' }
]
</script>
<template>
    <Navbar />
    <div class="flex flex-col gap-12 bg-white pb-20 min-h-screen font-sans">
        <div class="max-w-6xl mx-auto px-4 py-8">
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div class="md:col-span-2 h-[300px] md:h-[450px]">
          <img :src="venue.images[0]" class="w-full h-full object-cover rounded-2xl" />
        </div>
        <div class="hidden md:flex flex-col gap-4 h-[450px]">
          <img :src="venue.images[1]" class="w-full h-1/2 object-cover rounded-2xl" />
          <img :src="venue.images[2]" class="w-full h-1/2 object-cover rounded-2xl" />
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        <div class="lg:col-span-2 space-y-10">
          <section>
            <h1 class="text-3xl font-bold text-[#071D3D]">{{ venue.name }}</h1>
            <div class="flex items-center gap-2 mt-2">
              <span class="text-orange-500 font-bold">4.50 ★</span>
              <span class="text-gray-400 text-sm">{{ venue.location }}</span>
            </div>
            <div class="mt-4">
              <span class="bg-gray-100 px-4 py-1.5 rounded-full text-xs font-semibold text-gray-600 border border-gray-200">🏀 Basket</span>
            </div>
            <p class="mt-6 text-gray-500 text-sm leading-relaxed">{{ venue.description }}</p>
          </section>

          <div class="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm text-blue-600">📍</div>
              <div>
                <p class="font-bold text-sm text-[#071D3D]">Lokasi Venue</p>
                <p class="text-xs text-gray-400">Jalan Kenari No. 1, Semaki, Umbulharjo...</p>
              </div>
            </div>
            <button class="text-blue-600 font-bold text-xs hover:underline">Buka Peta</button>
          </div>

          <section>
            <h3 class="font-bold text-[#071D3D] mb-4">Fasilitas</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div v-for="f in venue.facilities" :key="f.name" class="flex items-center gap-2 text-gray-600">
                <span>{{ f.icon }}</span> {{ f.name }}
              </div>
            </div>
            <button class="mt-6 text-xs text-gray-400 border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50">Lihat Fasilitas Lengkap</button>
          </section>

          <section>
            <div class="flex items-center gap-3 mb-6">
              <div class="w-6 h-6 border-2 border-[#071D3D] rounded-full flex items-center justify-center">
                <div class="w-2 h-2 bg-[#071D3D] rounded-full"></div>
              </div>
              <h3 class="font-bold text-[#071D3D] text-xl">Pilih Lapangan & Waktu</h3>
            </div>

            <div class="border border-gray-100 rounded-2xl p-6 shadow-sm">
              <div class="flex items-center justify-between border-b border-gray-100 pb-4 mb-8 overflow-x-auto">
                <div class="flex gap-4">
                  <button v-for="d in dates" :key="d.date" 
                    @click="selectedDate = d.date"
                    :class="[
                      'flex flex-col items-center min-w-[65px] py-3 rounded-xl transition-all',
                      selectedDate === d.date ? 'bg-[#071D3D] text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50'
                    ]">
                    <span class="text-[10px] uppercase font-bold">{{ d.day }}</span>
                    <span class="text-sm font-bold">{{ d.date }}</span>
                  </button>
                </div>
                <div class="flex gap-2 pl-4">
                  <button class="border border-gray-200 px-4 py-2 rounded-xl text-xs font-bold text-gray-600 flex items-center gap-2">
                    Filter waktu <span class="text-[10px]">⇅</span>
                  </button>
                  <button class="border border-gray-200 px-4 py-2 rounded-xl text-xs font-bold text-gray-600 flex items-center gap-2">
                    Cabor <span class="text-[10px]">▼</span>
                  </button>
                </div>
              </div>

              <div class="flex flex-col md:flex-row gap-6">
                <img :src="venue.images[0]" class="w-full md:w-64 h-40 object-cover rounded-2xl" />
                <div class="flex flex-col justify-between py-1">
                  <div>
                    <h4 class="font-bold text-[#071D3D] text-lg">Lapangan Utama</h4>
                    <p class="text-xs text-gray-400">Depan Pintu Masuk</p>
                    <div class="flex gap-6 mt-4 text-xs font-semibold text-gray-500">
                      <span class="flex items-center gap-2">📍 Indoor</span>
                      <span class="flex items-center gap-2">🧱 Lantai</span>
                    </div>
                  </div>
                  <button class="mt-6 md:mt-0 bg-[#071D3D] text-white text-xs px-6 py-3 rounded-xl font-bold w-fit flex items-center gap-2 shadow-lg shadow-blue-900/20 active:scale-95 transition-transform">
                    3 Jadwal Tersedia <span class="text-base">→</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div class="flex items-center gap-3 mb-6">
              <div class="w-6 h-6 border-2 border-[#071D3D] rounded-full flex items-center justify-center">
                <div class="w-2 h-2 bg-[#071D3D] rounded-full"></div>
              </div>
              <h3 class="font-bold text-[#071D3D] text-xl">Ulasan</h3>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              <div v-for="label in ['Kebersihan', 'Kondisi Lapangan', 'Komunikasi']" :key="label">
                <p class="text-xs font-bold text-gray-500 mb-2">{{ label }}</p>
                <div class="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div class="h-full bg-[#071D3D]" style="width: 85%"></div>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div v-for="r in venue.reviews" :key="r.name" class="p-5 border border-gray-100 rounded-2xl bg-white shadow-sm">
                <div class="flex justify-between items-start mb-4">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xs">{{ r.avatar }}</div>
                    <div>
                      <p class="text-sm font-bold text-[#071D3D]">{{ r.name }}</p>
                      <p class="text-[10px] text-gray-400">Diulas · {{ r.date }}</p>
                    </div>
                  </div>
                  <span class="text-xs font-bold text-orange-500">⭐ {{ r.rating }}</span>
                </div>
                <p class="text-xs text-gray-500 leading-relaxed">{{ r.comment }}</p>
                <p class="text-[10px] text-gray-400 mt-4 border-t pt-2 font-medium uppercase tracking-wider">Lapangan Utama</p>
              </div>
            </div>
          </section>
        </div>

        <div class="relative">
          <div class="sticky top-8 space-y-6">
            <div class="bg-white border border-gray-100 rounded-[32px] p-8 shadow-2xl shadow-gray-100">
              <p class="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Mulai dari</p>
              <div class="flex items-baseline gap-1 mt-1">
                <span class="text-2xl font-black text-[#071D3D]">Rp 45.000</span>
                <span class="text-xs text-gray-400 font-bold">Per Sesi</span>
              </div>
              <router-link 
                :to="{ name: 'VenuePayment', params: { id: venue.id || 1 } }"
                class="inline-block text-center w-full bg-[#071D3D] hover:bg-[#0a2a5a] text-white font-bold py-4 rounded-2xl mt-8 transition-all shadow-xl shadow-blue-900/30 active:scale-95"
              >
                Booking
              </router-link>
            </div>

            <div class="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
              <h4 class="font-bold text-[#071D3D] text-sm mb-4 leading-relaxed">Booking lewat aplikasi Samudra.com lebih banyak keuntungan!</h4>
              <ul class="space-y-4 text-xs text-gray-600 font-semibold">
                <li class="flex items-center gap-3">
                  <span class="text-blue-600">%</span> Lebih banyak promo menarik
                </li>
                <li class="flex items-center gap-3">
                  <span class="text-blue-600">🕒</span> Reschedule jadwal booking*
                </li>
              </ul>
              <button class="w-full border-2 border-gray-100 text-gray-500 font-bold py-3.5 rounded-2xl mt-8 text-xs hover:bg-gray-50 transition-colors">
                📥 Unduh Aplikasi
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
    </div>
    <Footer />
</template>


<style scoped>
.overflow-x-auto::-webkit-scrollbar {
  display: none;
}
.overflow-x-auto {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>