<script setup>
import Navbar from '../../components/Navbar.vue';
import Footer from '../../components/Footer.vue';
import { ref, computed } from 'vue';

const allMainEvents = ref([
    { id: 1, title: 'Mabar Badminton', sport: 'Badminton', date: 'Sel, 3 Okt 2023 - 20:00', location: 'Gor Sentosa, Kota Medan', online: 0, tunai: 25000, host: 'Puma Badmin', icon: '🏸' },
    { id: 2, title: 'Fun Futsal', sport: 'Futsal', date: 'Jumat, 6 Okt 2023 - 17:00', location: 'Lapangan Juara, Kota Semarang', online: 0, tunai: 35000, host: "Let's Play Futsal", icon: '⚽' },
    { id: 3, title: 'Basket Yuk!', sport: 'Basket', date: 'Sabtu, 7 Okt 2023 - 10:00', location: 'Gor Analisa, Kota Yogyakarta', online: 0, tunai: 50000, host: 'Basket Jaya Merah', icon: '🏀' },
    { id: 4, title: 'Futsal Biar Sehat', sport: 'Futsal', date: 'Rab, 11 Okt 2023 - 20:00', location: 'Lapangan Singosari, Jakarta Timur', online: 0, tunai: 40000, host: 'Go Futsal', icon: '⚽' },
    { id: 5, title: 'Badminton Bareng Kita', sport: 'Badminton', date: 'Sabtu, 14 Okt 2023 - 9:45', location: 'Gor Garuda, Jakarta Selatan', online: 0, tunai: 70000, host: 'Kita Badminton', icon: '🏸' },
    { id: 6, title: 'Mabar Badminton', sport: 'Badminton', date: 'Minggu, 15 Okt 2023 - 13:30', location: 'Gor Biawu, Kota Malang', online: 0, tunai: 70000, host: 'Badmin Srigala', icon: '🏸' },
    { id: 7, title: 'Tenis Pagi Jakarta', sport: 'Tenis', date: 'Sen, 16 Okt 2023 - 07:00', location: 'Kemang, Jakarta Selatan', online: 0, tunai: 45000, host: 'Tennis Club', icon: '🎾' },
]);

const sparringEvents = ref([
    { id: 1, category: 'Futsal', teamName: 'Gracias Team', logo: 'https://placehold.co/100x100/071D3D/white?text=GT', date: '3 Oktober 2023 - 14:00', location: 'Lapangan Jujur, Kota Medan.', priceOnline: 0, priceCash: 25000 },
    { id: 2, category: 'Basket', teamName: 'Bonjovi Basket Club', logo: 'https://placehold.co/100x100/1e293b/white?text=BBC', date: '10 Oktober 2023 - 10:00', location: 'Gor Superia, Kota Surabaya.', priceOnline: 0, priceCash: 50000 },
    { id: 3, category: 'Badminton', teamName: 'Chill Badminton', logo: 'https://placehold.co/100x100/0f172a/white?text=CB', date: '11 Oktober 2023 - 15:00', location: 'Gor Serupun, Kota Malang.', priceOnline: 0, priceCash: 35000 },
    { id: 4, category: 'Futsal', teamName: 'Spartan FC', logo: 'https://placehold.co/100x100/dc2626/white?text=SFC', date: '15 Oktober 2023 - 19:00', location: 'VIVA Futsal, Jakarta.', priceOnline: 0, priceCash: 45000 }
]);

const kompetisiEvents = ref([
    { id: 1, title: 'Tournament Weekly', sport: 'Futsal', date: '3 Oktober 2023 - 19:00', location: 'Lapangan Sentosa, Surabaya', host: 'Gus Futsal Team', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=500', sportIcon: '⚽' },
    { id: 2, title: 'Tournament Monthly', sport: 'Basket', date: '7 Oktober 2023 - 8:30', location: 'Gor Sejahtera, Kediri.', host: 'Great Basket Team', image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=500', sportIcon: '🏀' },
    { id: 3, title: 'Tournament Weekly', sport: 'Badminton', date: '11 Oktober 2023 - 16:00', location: 'Gor Bergema, Kota Padang.', host: 'Badminton Fun', image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=500', sportIcon: '🏸' },
    { id: 4, title: 'Regional Tennis Cup', sport: 'Tennis', date: '20 Oktober 2023 - 09:00', location: 'Elite Court, Jakarta', host: 'Tennis ID', image: 'https://images.unsplash.com/photo-1595435064219-5df2ef5a454c?q=80&w=500', sportIcon: '🎾' }
]);

const limitMain = ref(6);
const limitSparring = ref(3);
const limitKompetisi = ref(3);

const displayedMain = computed(() => allMainEvents.value.slice(0, limitMain.value));
const displayedSparring = computed(() => sparringEvents.value.slice(0, limitSparring.value));
const displayedKompetisi = computed(() => kompetisiEvents.value.slice(0, limitKompetisi.value));

const loadMoreMain = () => { limitMain.value += 3 };
const loadMoreSparring = () => { limitSparring.value += 3 };
const loadMoreKompetisi = () => { limitKompetisi.value += 3 };

const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value).replace('Rp', 'Rp. ');
};
</script>

<template>
    <Navbar />

    <div class="flex flex-col gap-16 bg-white pb-24 min-h-screen font-sans">

        <div class="relative bg-slate-50 px-4 py-24 border-gray-100 border-b w-full overflow-hidden text-center">
            <div class="absolute inset-0 opacity-[0.05]"
                style="background-image: url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cpath d=&quot;M30 0l30 30-30 30L0 30z&quot; fill=&quot;%23071D3D&quot; fill-rule=&quot;evenodd&quot;/%3E%3C/svg%3E'); background-size: 80px 80px;">
            </div>
            <div class="z-10 relative flex flex-col items-center gap-8">
                <h2 class="font-extrabold text-[#071D3D] text-4xl md:text-6xl tracking-tight leading-tight">Cari Event Olahraga Menarik</h2>
                <button class="group flex items-center gap-3 bg-[#071D3D] hover:bg-[#0a2a5a] shadow-2xl px-12 py-5 rounded-2xl font-bold text-white text-lg transition-all active:scale-95">
                    <span>Tambahkan Event</span>
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>
            </div>
        </div>

        <div class="z-20 mx-auto mt-4 px-4 w-full max-w-6xl">
            <div class="flex md:flex-row flex-col items-center gap-4 bg-white shadow-2xl p-8 border border-gray-100 rounded-[2.5rem]">
                <div class="relative flex-1 w-full group">
                    <select class="w-full bg-gray-50 p-4 pr-12 rounded-xl border border-gray-100 outline-none focus:ring-2 focus:ring-blue-500 appearance-none font-medium text-gray-600 cursor-pointer">
                        <option disabled selected>Pilih Aktivitas</option>
                        <option>Main Bareng</option>
                        <option>Sparring</option>
                        <option>Kompetisi</option>
                    </select>
                    <div class="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
                <button class="bg-[#071D3D] hover:bg-[#0a2a5a] px-12 py-4 rounded-xl w-full md:w-auto font-bold text-white transition-all active:scale-95">
                    Temukan
                </button>
            </div>
        </div>

        <section class="mx-auto px-4 w-full max-w-6xl">
            <div class="flex items-center gap-4 mb-10">
                <h2 class="font-black text-[#071D3D] text-2xl uppercase tracking-tight">Event Main Bareng</h2>
                <div class="bg-gray-200 flex-grow h-[2px]"></div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <router-link v-for="event in displayedMain" :key="'main-' + event.id" 
                    :to="`/aktivitas/aktivitas-mabar/${event.id}`"
                    class="group bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
                    <p class="text-blue-600 font-bold text-xs mb-2">{{ event.date }}</p>
                    <h3 class="text-xl font-black text-[#071D3D] mb-6 leading-tight group-hover:text-blue-800">{{ event.title }}</h3>
                    <div class="space-y-4 mb-8">
                        <div class="flex items-center gap-3 text-sm font-semibold text-gray-500">
                            <span class="bg-gray-100 p-2 rounded-lg">{{ event.icon }}</span> {{ event.sport }}
                        </div>
                        <div class="flex items-center gap-3 text-sm font-semibold text-gray-500">📍 <span class="truncate">{{ event.location }}</span></div>
                        <div class="flex items-center gap-3 text-sm font-semibold text-gray-500">💵 <span>Online <b class="text-gray-900">Rp 0</b> | Tunai <b class="text-gray-900">{{ formatCurrency(event.tunai) }}</b></span></div>
                    </div>
                    <div class="pt-5 border-t border-gray-50 flex justify-between items-center text-[10px] font-bold text-gray-400">
                        <span>HOST: <span class="text-gray-900 uppercase">{{ event.host }}</span></span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-gray-300 group-hover:text-blue-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                            <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </div>
                </router-link>
            </div>
            <div v-if="limitMain < allMainEvents.length" class="flex justify-center mt-12">
                <button @click="loadMoreMain" class="group flex items-center gap-2 text-[#071D3D] font-extrabold text-lg hover:underline underline-offset-8 transition-all">
                    Tampilkan Lebih Banyak 
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                        <path d="M19 14l-7 7-7-7" />
                    </svg>
                </button>
            </div>
        </section>

        <section class="mx-auto px-4 w-full max-w-6xl">
            <div class="flex items-center gap-4 mb-10">
                <h2 class="text-2xl font-black text-[#071D3D] uppercase tracking-tight">Event Sparring</h2>
                <div class="h-[2px] w-full bg-gray-200 flex-grow"></div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <router-link v-for="event in displayedSparring" :key="'sparring-' + event.id"
                    :to="`/aktivitas/aktivitas-sparring/${event.id}`"
                    class="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
                    <div class="flex items-center gap-5 mb-8">
                        <div class="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-50 shadow-inner flex-shrink-0">
                            <img :src="event.logo" class="w-full h-full object-cover">
                        </div>
                        <div>
                            <p class="text-xs font-bold text-blue-700 uppercase mb-1">{{ event.category }}</p>
                            <h3 class="text-xl font-black text-gray-900 group-hover:text-[#071D3D]">{{ event.teamName }}</h3>
                        </div>
                    </div>
                    <div class="space-y-4 text-gray-500 font-semibold text-sm">
                        <div class="flex items-center gap-4">📅 <span>{{ event.date }}</span></div>
                        <div class="flex items-center gap-4">📍 <span class="truncate">{{ event.location }}</span></div>
                        <div class="flex items-center gap-4 pt-2">💰 <span>Online <b class="text-gray-900">Rp 0</b> | Tunai <b class="text-gray-900">{{ formatCurrency(event.priceCash) }}</b></span></div>
                    </div>
                </router-link>
            </div>
            <div v-if="limitSparring < sparringEvents.length" class="flex justify-center mt-12">
                <button @click="loadMoreSparring" class="group flex items-center gap-2 text-[#071D3D] font-extrabold text-lg hover:underline underline-offset-8 transition-all">
                    Tampilkan Lebih Banyak 
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                        <path d="M19 14l-7 7-7-7" />
                    </svg>
                </button>
            </div>
        </section>

        <section class="mx-auto px-4 w-full max-w-6xl">
            <div class="flex items-center gap-4 mb-10">
                <h2 class="text-2xl font-black text-[#071D3D] uppercase tracking-tight">Event Kompetisi</h2>
                <div class="h-[2px] w-full bg-gray-200 flex-grow"></div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <router-link v-for="event in displayedKompetisi" :key="'komp-' + event.id"
                    :to="`/aktivitas/aktivitas-kompetisi/${event.id}`"
                    class="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl transition-all group">
                    <div class="h-52 overflow-hidden">
                        <img :src="event.image" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                    </div>
                    <div class="p-8 text-left">
                        <h3 class="text-xl font-black text-[#071D3D] mb-6 group-hover:text-blue-700">{{ event.title }}</h3>
                        <div class="space-y-3 mb-8 font-semibold text-gray-500 text-sm">
                            <div class="flex items-center gap-3">📅 {{ event.date }}</div>
                            <div class="flex items-center gap-3">{{ event.sportIcon }} {{ event.sport }}</div>
                            <div class="flex items-center gap-3">📍 {{ event.location }}</div>
                        </div>
                        <div class="pt-5 border-t border-gray-50 text-[10px] font-bold text-gray-400 uppercase">
                            Penyelenggara: <span class="text-gray-900 uppercase">{{ event.host }}</span>
                        </div>
                    </div>
                </router-link>
            </div>
            <div v-if="limitKompetisi < kompetisiEvents.length" class="flex justify-center mt-12">
                <button @click="loadMoreKompetisi" class="group flex items-center gap-2 text-[#071D3D] font-extrabold text-lg hover:underline underline-offset-8 transition-all">
                    Tampilkan Lebih Banyak 
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                        <path d="M19 14l-7 7-7-7" />
                    </svg>
                </button>
            </div>
        </section>

    </div>

    <Footer />
</template>