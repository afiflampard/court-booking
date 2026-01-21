<script setup>
import { ref, computed } from 'vue';
import Navbar from '../../components/Navbar.vue';
import Footer from '../../components/Footer.vue';

const venues = ref([
    {
        id: 1,
        category: 'LAPANGAN BASKET',
        name: 'GOR Gajah duduk',
        location: 'Kota Medan, Jln Wiliem Iskandar Muda',
        price: '50K',
        date: '04 September 2023',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeruAGrHRD-73fXhYnheMsOUmtrvFrEKd2WA&s'
    },
    {
        id: 2,
        category: 'LAPANGAN BASKET',
        name: 'Situroma Gor',
        location: 'Kota Semarang, Jln Wahid Hasim no 56',
        price: '54K',
        date: '04 September 2023',
        image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=2069&auto=format&fit=crop'
    },
    {
        id: 3,
        category: 'LAPANGAN BASKET',
        name: 'GOR Amungrogo',
        location: 'Semaki, Umbulharjo, Yogyakarta',
        price: '45K',
        date: '04 September 2023',
        image: 'https://images.unsplash.com/photo-1519861155730-0b5fbf0dd889?q=80&w=2071&auto=format&fit=crop'
    },
    {
        id: 4,
        category: 'LAPANGAN BASKET',
        name: 'GOR Glora Raya',
        location: 'Kota Bekasi, Jln Manuk Wari no. 7',
        price: '60K',
        date: '04 September 2023',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 5,
        category: 'LAPANGAN BASKET',
        name: 'Hapsra Gor',
        location: 'Jln Pemuda no.117, Jember Timur',
        price: '50K',
        date: '04 September 2023',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 6,
        category: 'LAPANGAN BASKET',
        name: 'Home Sweet GOR',
        location: 'Monas, Jakarta Pusat',
        price: '80K',
        date: '04 September 2023',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 7,
        category: 'LAPANGAN BASKET',
        name: 'Satria Muda Court',
        location: 'Jakarta Utara',
        price: '100K',
        date: '08 September 2023',
        image: 'https://images.unsplash.com/photo-1519861155730-0b5fbf0dd889?q=80&w=2071&auto=format&fit=crop'
    }
]);

const currentPage = ref(1);
const cardsPerPage = 6;

const totalPages = computed(() => {
    return Math.ceil(venues.value.length / cardsPerPage);
});

const displayedVenues = computed(() => {
    const startIndex = (currentPage.value - 1) * cardsPerPage;
    const endIndex = startIndex + cardsPerPage;
    return venues.value.slice(startIndex, endIndex);
});

const goToPage = (page) => {
    currentPage.value = page;
    window.scrollTo({ top: 450, behavior: 'smooth' });
};

const nextPage = () => {
    if (currentPage.value < totalPages.value) currentPage.value++;
};

const prevPage = () => {
    if (currentPage.value > 1) currentPage.value--;
};
</script>

<template>
    <Navbar />

    <div class="flex flex-col gap-6 bg-white min-h-screen font-sans">

        <div class="relative bg-slate-50 px-4 py-20 border-gray-100 border-b w-full overflow-hidden">
            <div class="absolute inset-0 opacity-[0.05]"
                style="background-image: url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cpath d=&quot;M30 0l30 30-30 30L0 30z&quot; fill=&quot;%23071D3D&quot; fill-rule=&quot;evenodd&quot;/%3E%3C/svg%3E'); background-size: 80px 80px;">
            </div>

            <div class="z-10 relative flex flex-col justify-center items-center gap-8 text-center">
                <h2 class="font-extrabold text-[#071D3D] text-3xl md:text-5xl tracking-tight">
                    Booking Lapangan Online Terbaik
                </h2>
                <button
                    class="group flex items-center gap-3 bg-[#071D3D] hover:bg-[#0a2a5a] shadow-2xl px-10 py-4 rounded-2xl font-bold text-white text-lg active:scale-95 transition-all">
                    <span>Daftarkan Venue</span>
                    <svg xmlns="http://www.w3.org/2000/svg"
                        class="w-6 h-6 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor" stroke-width="2.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>
            </div>
        </div>

        <div class="z-20 mx-auto mt-6 px-4 w-full max-w-6xl">
            <div
                class="flex md:flex-row flex-col items-center gap-4 bg-white shadow-2xl p-6 border border-gray-100 rounded-3xl">
                <div class="relative flex-2 w-full">
                    <div class="left-4 absolute inset-y-0 flex items-center text-gray-400 pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input type="text" placeholder="Cari Nama Venue"
                        class="block bg-gray-50 py-4 pr-4 pl-12 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 w-full" />
                </div>
                <div class="relative flex-1 w-full">
                    <div class="left-4 absolute inset-y-0 flex items-center text-gray-400 pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>

                    <select
                        class="block bg-gray-50 py-4 pr-10 pl-12 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 w-full appearance-none cursor-pointer">
                        <option>Lokasi</option>
                        <option>Jakarta</option>
                        <option>Surabaya</option>
                    </select>

                    <div class="right-4 absolute inset-y-0 flex items-center text-gray-400 pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor" stroke-width="2.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
                <div class="relative flex-1 w-full">
                    <select
                        class="block bg-gray-50 px-4 py-4 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 w-full appearance-none cursor-pointer">
                        <option>Cabang Olahraga</option>
                        <option>Basket</option>
                        <option>Badminton</option>
                    </select>
                </div>
                <button
                    class="flex justify-center items-center gap-2 bg-[#071D3D] hover:bg-[#0a2a5a] shadow-lg px-10 py-4 rounded-xl w-full md:w-auto font-bold text-white transition-all">
                    <span>Temukan</span>
                </button>
            </div>
        </div>

        <div class="bg-gray-50 px-4 md:px-10 py-16">
            <div class="mx-auto max-w-7xl">

                <div class="flex md:flex-row flex-col justify-between items-center gap-4 mb-12">
                    <p class="font-medium text-gray-500 text-sm">
                        Menampilkan : <span class="font-bold text-black">{{ displayedVenues.length }} / {{ venues.length
                        }} tempat</span>
                    </p>
                    <div class="flex items-center gap-2">
                        <span class="font-medium text-gray-500 text-sm">Urutan :</span>
                        <select class="bg-transparent outline-none font-bold text-[#071D3D] cursor-pointer">
                            <option>Harga terendah</option>
                            <option>Harga tertinggi</option>
                        </select>
                    </div>
                </div>

                <div class="gap-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    <div v-for="(venue, index) in displayedVenues" :key="index"
                        @click="$router.push(`/venue/${venue.id}`)"
                        class="group block bg-white shadow-sm hover:shadow-2xl border border-gray-100 rounded-[2rem] overflow-hidden transition-all hover:-translate-y-2 duration-300 cursor-pointer">

                        <div class="h-56 overflow-hidden">
                            <img :src="venue.image"
                                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>

                        <div class="p-7">
                            <span class="font-black text-[#071D3D] text-[10px] uppercase tracking-[0.2em]">{{
                                venue.category }}</span>
                            <h3
                                class="mt-2 font-extrabold text-gray-900 group-hover:text-blue-700 text-xl transition-colors">
                                {{ venue.name }}</h3>
                            <p class="mt-2 mb-6 text-gray-400 text-sm line-clamp-1">{{ venue.location }}</p>

                            <div class="flex justify-between items-end pt-5 border-gray-50 border-t">
                                <div class="flex-1">
                                    <p class="font-bold text-[10px] text-gray-300 uppercase">Mulai Dari</p>
                                    <p class="font-black text-[#071D3D] text-xl">
                                        {{ venue.price }}<span class="font-medium text-gray-400 text-xs">/Sesi</span>
                                    </p>
                                </div>

                                <div class="flex items-center gap-3 ml-auto">
                                    <p class="font-medium text-[10px] text-gray-400 whitespace-nowrap">
                                        {{ venue.date }}
                                    </p>
                                    <div
                                        class="bg-gray-50 group-hover:bg-[#071D3D] shadow-sm p-2.5 rounded-full text-gray-400 group-hover:text-white transition-all">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none"
                                            viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex justify-center items-center gap-3 mt-20">
                    <button @click="prevPage" :disabled="currentPage === 1"
                        class="bg-white hover:bg-[#071D3D] disabled:opacity-20 shadow-sm p-3 border border-gray-100 rounded-full hover:text-white transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor" stroke-width="3">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    <div class="flex gap-2">
                        <button v-for="page in totalPages" :key="page" @click="goToPage(page)"
                            :class="page === currentPage ? 'bg-[#071D3D] text-white shadow-lg' : 'bg-white text-gray-400 border border-gray-100'"
                            class="px-5 py-2 rounded-xl font-bold transition-all">
                            {{ page }}
                        </button>
                    </div>

                    <button @click="nextPage" :disabled="currentPage === totalPages"
                        class="bg-white hover:bg-[#071D3D] disabled:opacity-20 shadow-sm p-3 border border-gray-100 rounded-full hover:text-white transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor" stroke-width="3">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

            </div>
        </div>
    </div>
    <Footer />
</template>

<style scoped>
.line-clamp-1 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>