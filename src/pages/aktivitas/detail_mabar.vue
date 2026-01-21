<script setup>
import { ref } from 'vue';
import Navbar from '../../components/Navbar.vue';
import Footer from '../../components/Footer.vue';

const mabarRecommendations = ref([
    { id: 1, date: 'Sel, 3 Okt 2023 - 20:00', title: 'Mabar Badminton', sport: 'Badminton', location: 'Gor Sentosa, Kota Medan.', price: '25.000', host: 'Puma Badmin' },
    { id: 2, date: 'Jumat, 6 Okt 2023 - 17:00', title: 'Fun Futsal', sport: 'Futsal', location: 'Lapangan Juara, Kota Semarang.', price: '35.000', host: "Let's Play Funsal" },
    { id: 3, date: 'Sabtu, 7 Okt 2023 - 10:00', title: 'Basket Yuk!', sport: 'Basket', location: 'Gor Analisa, Kota Yogyakarta.', price: '50.000', host: 'Basket Jaya Merah' },
]);
</script>

<template>
    <div class="bg-white min-h-screen font-sans text-slate-900">
        <Navbar />

        <div class="relative bg-slate-50 border-b border-gray-100 w-full overflow-hidden">
            <div class="absolute inset-0 opacity-[0.05] pointer-events-none"
                style="background-image: url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cpath d=&quot;M30 0l30 30-30 30L0 30z&quot; fill=&quot;%23071D3D&quot; fill-rule=&quot;evenodd&quot;/%3E%3C/svg%3E'); background-size: 80px 80px;">
            </div>

            <div class="max-w-6xl mx-auto px-4 py-20 relative z-10">
                <div class="flex flex-col items-start gap-8">

                    <button
                        class="group flex items-center gap-3 bg-[#071D3D] hover:bg-[#0a2a5a] shadow-2xl px-10 py-4 rounded-2xl font-bold text-white text-lg transition-all active:scale-95">
                        <span>🏸</span>
                        <span>Mabar Badminton</span>
                        <svg xmlns="http://www.w3.org/2000/svg"
                            class="w-6 h-6 transition-transform group-hover:translate-x-2" fill="none"
                            viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>

                    <div class="space-y-4 text-left">
                        <h1
                            class="font-extrabold text-[#071D3D] text-3xl md:text-5xl tracking-tight leading-tight max-w-2xl">
                            Badminton Gor Sentosa
                        </h1>

                        <div class="flex items-center gap-6 font-semibold text-slate-500">
                            <div class="flex items-center gap-2 text-base">
                                <span class="text-slate-400">Oleh</span>
                                <span class="text-[#071D3D]">Admin</span>
                            </div>
                            <span class="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                            <div class="flex items-center gap-2 text-base">
                                <span class="text-slate-400">Peserta</span>
                                <span class="text-[#071D3D]">0/2</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <main class="max-w-6xl mx-auto px-6 py-12 md:py-16">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

                <div class="lg:col-span-2 space-y-12">
                    <div
                        class="rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200 border border-slate-100">
                        <img src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200"
                            alt="Detail Event"
                            class="w-full h-[300px] md:h-[500px] object-cover hover:scale-105 transition-transform duration-700" />
                    </div>

                    <article class="prose prose-slate lg:prose-lg max-w-none">
                        <h3 class="text-2xl font-black text-[#071D3D] mb-4">Tentang Mabar</h3>
                        <p class="text-slate-600 leading-relaxed">
                            Yuk main bareng, daripada rebahan gabut mending olahraga! Jangan takut, pemula juga boleh
                            join kok. Kita seru-seruan bareng di lapangan dengan atmosfer yang suportif dan
                            menyenangkan.
                        </p>
                    </article>

                    <section>
                        <h3 class="text-2xl font-black text-[#071D3D] mb-4 flex items-center gap-3">
                            <span
                                class="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-xl text-xl">📍</span>
                            Lokasi
                        </h3>
                        <p class="text-slate-600 font-medium mb-6 ml-1">HPX5+J2 Bantan Tim., Kota Medan, Sumatera Utara
                        </p>

                        <div
                            class="rounded-[2rem] overflow-hidden border-4 border-white shadow-xl aspect-video md:aspect-auto md:h-96">
                            <iframe class="w-full h-full grayscale-[0.2] contrast-[1.1]"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.9!2d98.7!3d3.6!"
                                frameborder="0" allowfullscreen>
                            </iframe>
                        </div>
                    </section>
                </div>

                <div class="lg:col-span-1">
                    <div
                        class="bg-[#334155] text-white p-8 rounded-[2.5rem] sticky top-24 shadow-2xl shadow-blue-900/20 border border-slate-600">
                        <div class="mb-8">
                            <p class="text-slate-400 text-sm font-bold uppercase tracking-widest mb-1">Harga Peserta</p>
                            <div class="flex items-baseline gap-2">
                                <span class="text-4xl font-black">Rp 25.000</span>
                                <span class="text-slate-400 text-sm">/org</span>
                            </div>
                            <div
                                class="mt-3 inline-block bg-yellow-400/10 border border-yellow-400/20 px-3 py-1 rounded-lg">
                                <p class="text-xs text-yellow-400 font-bold uppercase">⚠️ Slot Sangat Terbatas!</p>
                            </div>
                        </div>

                        <button
                            class="w-full bg-white text-[#334155] font-black py-5 rounded-2xl hover:bg-blue-50 transition-all active:scale-[0.97] mb-6 shadow-lg text-lg tracking-wide">
                            DAFTAR SEKARANG
                        </button>

                        <div
                            class="flex items-start gap-3 p-4 bg-slate-800/50 rounded-2xl mb-8 border border-slate-700">
                            <span class="text-lg">💰</span>
                            <p class="text-[11px] leading-relaxed text-slate-300 font-medium italic">
                                Catatan: Event ini hanya menerima pembayaran tunai langsung di lokasi lapangan.
                            </p>
                        </div>

                        <div class="space-y-6 border-t border-slate-600 pt-6">
                            <div class="flex items-center gap-4 group">
                                <div
                                    class="w-12 h-12 bg-slate-700 rounded-2xl flex items-center justify-center text-xl group-hover:bg-slate-600 transition-colors">
                                    📅</div>
                                <div>
                                    <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest">Waktu</p>
                                    <p class="text-sm font-bold italic">Sen, 2 Okt 2023</p>
                                    <p class="text-xs text-slate-300">14:00 - 16:00 WIB</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-4 group">
                                <div
                                    class="w-12 h-12 bg-slate-700 rounded-2xl flex items-center justify-center text-xl group-hover:bg-slate-600 transition-colors">
                                    🏟️</div>
                                <div>
                                    <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest">Tempat
                                    </p>
                                    <p class="text-sm font-bold truncate italic">Gor Sentosa Medan</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="mt-24 md:mt-32">
                <div class="flex items-center gap-6 mb-12">
                    <h2 class="text-3xl font-black text-[#071D3D] uppercase tracking-tighter shrink-0">Rekomendasi Mabar
                    </h2>
                    <div class="h-[2px] bg-slate-100 w-full"></div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    <div v-for="item in mabarRecommendations" :key="item.id"
                        class="group bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
                        <div class="flex justify-between items-start mb-6">
                            <p class="text-blue-600 font-black text-[10px] uppercase tracking-[0.2em]">{{ item.date }}
                            </p>
                            <span class="bg-slate-50 p-2 rounded-lg text-lg">🏸</span>
                        </div>

                        <h4
                            class="font-black text-2xl text-[#071D3D] mb-6 leading-tight group-hover:text-blue-700 transition-colors">
                            {{ item.title }}</h4>

                        <div class="space-y-4 text-sm font-bold text-slate-500">
                            <div class="flex items-center gap-3">
                                <span class="text-slate-300">📍</span>
                                <span class="truncate">{{ item.location }}</span>
                            </div>
                            <div class="flex items-center gap-3 py-3 border-y border-slate-50">
                                <span class="text-slate-300">💵</span>
                                <div class="flex gap-2 items-center">
                                    <span class="text-slate-400 font-medium">Tunai</span>
                                    <span class="text-[#071D3D] font-black">Rp {{ item.price }}</span>
                                </div>
                            </div>
                        </div>

                        <div class="mt-8 flex items-center justify-between">
                            <div class="flex flex-col">
                                <span class="text-[9px] uppercase text-slate-400 font-black tracking-widest">Host</span>
                                <span class="text-xs font-bold text-slate-800">{{ item.host }}</span>
                            </div>
                            <div
                                class="w-8 h-8 rounded-full bg-[#071D3D] flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-500">
                                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                        d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="mt-16 text-center">
                    <button
                        class="px-12 py-4 rounded-2xl border-2 border-[#071D3D] text-[#071D3D] font-black hover:bg-[#071D3D] hover:text-white transition-all duration-300 uppercase text-xs tracking-[0.2em] active:scale-95 shadow-xl shadow-blue-900/10">
                        Lihat Semua Event ↓
                    </button>
                </div>
            </div>
        </main>

        <Footer />
    </div>
</template>

<style scoped>
.sticky {
    z-index: 20;
}

html {
    scroll-behavior: smooth;
}
</style>