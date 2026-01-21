<script setup>
import Navbar from '../../components/Navbar.vue';
import Footer from '../../components/Footer.vue';
import { ref, computed } from 'vue';

const articles = ref([
    { id: 1, category: 'BASKET', title: 'Preview Latvia VS Kanada FIBA WC 23', excerpt: 'Preview Latvia VS Kanada FIBA WC 23', author: 'Aini', date: '04 September 2023', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=500' },
    { id: 2, category: 'SEPAK BOLA', title: 'Arema Malang Menang Atas PSS Sleman', excerpt: 'Arema Malang Menang Atas PSS Sleman', author: 'Yustin', date: 'September 2023', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=500' },
    { id: 3, category: 'FUTSAL', title: 'Supersoccer Euro Futsal Championship Regional', excerpt: 'Digelar di Surabaya! Dijamin Banyak Keseruan', author: 'Amalia', date: '22 September 2023', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=500' },
    { id: 4, category: 'BULU TANGKIS', title: 'Apriyani/Fadia Raih Perak di Kejuaraan Dunia', excerpt: 'Bukan ganda putra, bukan pula tunggal putra...', author: 'M. Susilo', date: '29 Agustus 2023', image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=500' },
    { id: 5, category: 'FUTSAL', title: 'Unggul FC Canangkan pada Liga Futsal', excerpt: 'Unggul FC tak mau terus terjebak hasil buruk...', author: 'Serafin', date: '07 Maret 2023', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=500' },
    { id: 6, category: 'SEPAK BOLA', title: '3 Alasan Suwon FC Tertarik Rekrut Arhan', excerpt: 'Klub K-League 1, Suwon FC, dilaporkan tengah...', author: 'Asad', date: '26 September 2023', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=500' },
    { id: 7, category: 'TENNIS', title: 'Kebangkitan Tenis Indonesia', excerpt: 'Langkah pasti petenis muda...', author: 'Admin', date: '10 Oktober 2023', image: 'https://images.unsplash.com/photo-1595435064219-5df2ef5a454c?q=80&w=500' },
]);

const searchQuery = ref('');

const filteredArticles = computed(() => {
    return articles.value.filter(article =>
        article.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
});

const currentPage = ref(1);
const itemsPerPage = 6;

const totalPages = computed(() => Math.ceil(filteredArticles.value.length / itemsPerPage));

const displayedArticles = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredArticles.value.slice(start, end);
});

const setPage = (page) => {
    if (page >= 1 && page <= totalPages.value) {
        currentPage.value = page;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};
</script>

<template>
    <Navbar />

    <div class="flex flex-col bg-white pb-20 min-h-screen font-sans">

        <div class="relative bg-slate-50 px-4 py-20 border-gray-100 border-b w-full overflow-hidden text-center">
            <div class="absolute inset-0 opacity-[0.05]"
                style="background-image: url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cpath d=&quot;M30 0l30 30-30 30L0 30z&quot; fill=&quot;%23071D3D&quot; fill-rule=&quot;evenodd&quot;/%3E%3C/svg%3E'); background-size: 80px 80px;">
            </div>

            <div class="z-10 relative flex flex-col items-center gap-10 max-w-4xl mx-auto">
                <h2 class="font-extrabold text-[#071D3D] text-3xl md:text-5xl tracking-tight leading-tight">
                    Temukan Artikel Serta Tips Seputar Olahraga
                </h2>

                <div class="relative w-full max-w-2xl group">
                    <div class="absolute inset-y-0 left-0 flex items-center pl-6 pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg"
                            class="w-6 h-6 text-gray-400 group-focus-within:text-[#071D3D] transition-colors"
                            fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>

                    <input v-model="searchQuery" type="text" placeholder="Cari artikel atau tips olahraga..."
                        class="w-full bg-white border-2 border-transparent shadow-2xl px-16 py-5 rounded-2xl text-lg font-medium outline-none focus:border-[#071D3D] focus:ring-4 focus:ring-[#071D3D]/10 transition-all placeholder:text-gray-400 text-[#071D3D]" />

                    <div class="absolute inset-y-2 right-2 hidden md:block">
                        <button
                            class="h-full bg-[#071D3D] text-white px-8 rounded-xl font-bold hover:bg-[#0a2a5a] transition-all active:scale-95">
                            Cari
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="max-w-6xl mx-auto px-4 mt-16 w-full">

            <div v-if="displayedArticles.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                <router-link v-for="article in displayedArticles" :key="article.id"
                    :to="{ name: 'BlogDetail', params: { id: article.id } }"
                    class="group bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                    <div class="h-56 overflow-hidden">
                        <img :src="article.image" :alt="article.title"
                            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                    </div>

                    <div class="p-8 flex flex-col flex-grow text-left">
                        <span class="text-xs font-bold text-blue-700 mb-3 uppercase tracking-widest">
                            {{ article.category }}
                        </span>

                        <h3
                            class="text-xl font-extrabold text-[#071D3D] mb-3 leading-tight group-hover:text-blue-700 transition-colors line-clamp-2">
                            {{ article.title }}
                        </h3>

                        <p class="text-sm text-gray-500 mb-8 line-clamp-2 flex-grow leading-relaxed">
                            {{ article.excerpt }}
                        </p>

                        <div
                            class="flex justify-between items-center pt-5 border-t border-gray-50 text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
                            <div class="flex items-center gap-1">
                                <span>Oleh</span>
                                <span class="text-gray-900">{{ article.author }}</span>
                            </div>
                            <span>{{ article.date }}</span>
                        </div>
                    </div>
                </router-link>
            </div>

            <div v-else class="py-20 text-center">
                <p class="text-xl text-gray-400 font-medium">Maaf, artikel yang Anda cari tidak ditemukan.</p>
            </div>

            <div v-if="totalPages > 1" class="flex justify-center items-center gap-3">
                <button @click="setPage(currentPage - 1)" :disabled="currentPage === 1"
                    class="p-3 rounded-xl border border-gray-100 text-gray-400 hover:text-[#071D3D] hover:bg-gray-50 disabled:opacity-30 disabled:hover:bg-transparent transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <div class="flex items-center gap-2">
                    <button v-for="page in totalPages" :key="page" @click="setPage(page)" :class="[
                        'w-12 h-12 rounded-xl font-bold text-sm transition-all border',
                        currentPage === page
                            ? 'bg-[#071D3D] text-white border-[#071D3D] shadow-lg shadow-[#071D3D]/20'
                            : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300 hover:text-gray-600'
                    ]">
                        {{ page }}
                    </button>
                </div>

                <button @click="setPage(currentPage + 1)" :disabled="currentPage === totalPages"
                    class="p-3 rounded-xl border border-gray-100 text-gray-400 hover:text-[#071D3D] hover:bg-gray-50 disabled:opacity-30 disabled:hover:bg-transparent transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </div>
    </div>

    <Footer />
</template>

<style scoped>
a {
    text-decoration: none;
}

.line-clamp-2 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>