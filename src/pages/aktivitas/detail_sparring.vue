<script setup>
import { ref } from 'vue';
import Navbar from '../../components/Navbar.vue';
import Footer from '../../components/Footer.vue';

const sparringRecommendations = ref([
    {
        id: 1,
        category: 'Basket',
        title: 'Bonjovi Basket Club',
        logo: 'https://cdn-icons-png.flaticon.com/512/887/887162.png', // Ganti dengan logo asli
        date: '10 Oktober 2023 - 10:00',
        location: 'Gor Superia, Kota Surabaya.',
        priceOnline: '0',
        priceTunai: '50.000'
    },
    {
        id: 2,
        category: 'Badminton',
        title: 'Chill Badminton',
        logo: 'https://cdn-icons-png.flaticon.com/512/2906/2906803.png', // Ganti dengan logo asli
        date: '11 Oktober 2023 - 15:00',
        location: 'Gor Serupun, Kota Malang.',
        priceOnline: '0',
        priceTunai: '35.000'
    }
]);
</script>

<template>
    <div class="bg-white min-h-screen font-sans text-slate-900">
        <Navbar />

        <header class="relative bg-slate-50 border-b border-gray-100 overflow-hidden">
            <div class="absolute inset-0 opacity-[0.05] pointer-events-none"
                style="background-image: url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cpath d=&quot;M30 0l30 30-30 30L0 30z&quot; fill=&quot;%23071D3D&quot; /%3E%3C/svg%3E'); background-size: 80px 80px;">
            </div>

            <div class="max-w-6xl mx-auto px-6 py-16 relative z-10">
                <div class="flex flex-col items-start gap-6">
                    <div class="flex items-center gap-4">
                        <button
                            class="group flex items-center gap-3 bg-[#071D3D] hover:bg-[#0a2a5a] shadow-2xl px-10 py-4 rounded-2xl font-bold text-white text-lg transition-all active:scale-95 shadow-blue-900/20">
                            <span class="text-xl md:text-2xl">⚽</span>

                            <span>Sparring Futsal</span>

                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="w-6 h-6 transition-transform group-hover:translate-x-2" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                        <div class="w-12 h-12 rounded-full border-2 border-white shadow-md overflow-hidden bg-white">
                            <img src="https://cdn-icons-png.flaticon.com/512/887/887162.png" alt="Club Logo"
                                class="w-full h-full object-cover">
                        </div>
                    </div>

                    <h1 class="text-4xl md:text-5xl font-black text-[#071D3D] tracking-tight">
                        Gracias Futsal Team
                    </h1>
                </div>
            </div>
        </header>

        <main class="max-w-6xl mx-auto px-6 py-12">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">

                <div class="lg:col-span-2 space-y-10">
                    <section>
                        <h2 class="text-2xl font-black text-[#071D3D] mb-4">Tentang Sparring</h2>
                        <p class="text-slate-600 leading-relaxed text-lg font-medium">
                            Biaya Included Wasit Tengah dan 1 Dooze Air Minum Kemasan Gelas. FG Bisa Dibicarakan.
                            Fun Games, Sportif dan Friendship. Diutamakan yang Bayar DP.
                        </p>
                    </section>

                    <section>
                        <h2 class="text-2xl font-black text-[#071D3D] mb-4 flex items-center gap-2">
                            <span>📍</span> Lokasi
                        </h2>
                        <p class="text-slate-600 font-semibold mb-6">Lapangan Jujur, Kota Medan, Sumatera Utara</p>

                        <div
                            class="rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm aspect-video bg-slate-100">
                            <iframe class="w-full h-full grayscale-[0.2]" src="https://www.google.com/maps/embed?..."
                                frameborder="0"></iframe>
                        </div>
                    </section>
                </div>

                <div class="lg:col-span-1">
                    <div
                        class="bg-[#334155] text-white p-8 rounded-[2.5rem] sticky top-24 shadow-2xl border border-slate-600">
                        <div class="mb-8">
                            <h3 class="text-3xl font-black">Rp. 80.000 <span
                                    class="text-sm font-normal text-slate-300">/Club</span></h3>
                            <p class="text-sm text-slate-300 mt-2 italic font-medium">Slot terbatas !</p>
                        </div>

                        <button
                            class="w-full bg-white text-[#071D3D] font-black py-4 rounded-2xl hover:bg-slate-100 transition-all active:scale-[0.98] mb-4 shadow-lg uppercase tracking-wide">
                            Ambil Sparring
                        </button>

                        <div class="flex items-start gap-3 mb-8">
                            <span class="text-lg">ℹ️</span>
                            <p class="text-[11px] text-slate-300 leading-relaxed italic">
                                Event ini hanya menerima metode pembayaran tunai !
                            </p>
                        </div>

                        <div class="space-y-6 pt-6 border-t border-slate-600/50">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-xl">
                                    📅</div>
                                <div>
                                    <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest">Waktu &
                                        Tanggal</p>
                                    <p class="text-sm font-bold">Mon, 2 Oct 2023 14:00-16:00</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-xl">
                                    🏟️</div>
                                <div>
                                    <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest">Lapangan
                                    </p>
                                    <p class="text-sm font-bold truncate max-w-[180px]">Lapangan Jujur, Kota Medan</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section class="mt-24">
                <div class="flex items-center gap-4 mb-10">
                    <h2 class="text-2xl font-black text-[#071D3D] uppercase tracking-tighter shrink-0">Rekomendasi
                        Sparring</h2>
                    <div class="h-[1.5px] bg-slate-200 flex-grow"></div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div v-for="item in sparringRecommendations" :key="item.id"
                        class="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">

                        <div class="flex items-center gap-4 mb-6">
                            <img :src="item.logo" class="w-14 h-14 rounded-full object-cover bg-slate-50 shadow-sm p-1">
                            <div>
                                <p class="text-blue-600 text-[11px] font-black uppercase tracking-wider mb-1">{{
                                    item.category }}</p>
                                <h4 class="font-black text-lg text-[#071D3D]">{{ item.title }}</h4>
                            </div>
                        </div>

                        <div class="space-y-4 text-sm font-semibold text-slate-500">
                            <p class="flex items-center gap-3">📅 {{ item.date }}</p>
                            <p class="flex items-center gap-3 truncate">📍 {{ item.location }}</p>

                            <div class="grid grid-cols-2 gap-2 pt-2">
                                <div class="bg-slate-50 p-2 rounded-lg border border-slate-100">
                                    <p class="text-[9px] uppercase text-slate-400">Online</p>
                                    <p class="text-[#071D3D] font-bold">Rp {{ item.priceOnline }}</p>
                                </div>
                                <div class="bg-slate-50 p-2 rounded-lg border border-slate-100">
                                    <p class="text-[9px] uppercase text-slate-400">Tunai</p>
                                    <p class="text-[#071D3D] font-bold">Rp {{ item.priceTunai }}</p>
                                </div>
                            </div>
                        </div>

                        <div class="mt-6 pt-4 border-t border-slate-50">
                            <button
                                class="w-full py-2 rounded-xl text-xs font-black text-[#071D3D] bg-slate-100 hover:bg-[#071D3D] hover:text-white transition-colors">
                                DETAIL
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </main>

        <Footer />
    </div>
</template>

<style scoped>
iframe {
    border: none;
}
</style>