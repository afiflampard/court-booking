<script setup>
import Navbar from '../../components/Navbar.vue';
import Footer from '../../components/Footer.vue';
import { ref } from 'vue'

const article = ref({
    title: 'Preview Latvia VS Kanada FIBA WC 23',
    author: 'Aini',
    date: '04 September 2023',
    mainImage: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200',
    content: [
        'Kanada telah memenangkan dua pertandingan terakhir mereka di Piala Dunia FIBA, tetapi mereka belum pernah memenangkan lebih dari dua pertandingan secara beruntun sejak rentetan lima kemenangan antara tahun 1982 dan 1986. Mereka telah mencetak lebih dari 125 poin dalam dua dari empat pertandingan terakhir mereka dalam kompetisi ini, termasuk saat melawan Lebanon (128-73).',
        'Latvia telah memenangkan dua pertandingan pertama mereka di Piala Dunia FIBA ini dan akan mencoba menjadi tim pertama sejak Lithuania pada tahun 1998 yang memenangkan tiga pertandingan pertama mereka dalam sejarah kompetisi ini; Latvia telah mencetak lebih dari 25 poin dalam kuarter pertama dari kedua pertandingan mereka dalam turnamen tahun ini.',
        'Kanada telah membuat 20 atau lebih assist dalam enam dari tujuh pertandingan mereka di Piala Dunia FIBA sejak dimulainya turnamen tahun 2019; mereka menghasilkan 44 assist dalam pertandingan terbaru mereka dalam kompetisi ini, lebih banyak daripada tim lain dalam satu pertandingan sejak assist mulai dilacak oleh FIBA.',
        'Shai Gilgeous-Alexander (Kanada) telah mencatatkan 10+ poin, 5+ rebound, dan 5+ assist dalam dua pertandingan sebelumnya di Piala Dunia FIBA, tetapi tidak ada pemain lain yang telah mencapai angka-angka tersebut dalam tiga pertandingan pertamanya dalam kompetisi ini.',
        'Rolands Smits telah mencetak 17+ poin dalam kedua pertandingan Latvia di Piala Dunia FIBA, menjadi satu-satunya pemain mereka yang mencetak 12 atau lebih poin dalam setiap pertandingan; Smits telah mencetak 13 dari 14 percobaannya dari 2P (92,9%).'
    ]
})

const relatedArticles = ref([
    {
        category: 'FUTSAL',
        title: 'Unggul FC Canangkan pada Liga Futsal',
        excerpt: 'Unggul FC tak mau terus terjebak hasil buruk dalam perjalanan...',
        author: 'Serafin',
        date: '07 Maret 2023',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=500&auto=format&fit=crop'
    },
    {
        category: 'FUTSAL',
        title: 'Supersoccer Euro Futsal Championship Regional',
        excerpt: 'Digelar Di Surabaya! Dijamin Banyak Keseruan...',
        author: 'Amalia',
        date: '22 September 2023',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=500&auto=format&fit=crop'
    }
])
</script>

<template>
    <Navbar />
    <div class="flex flex-col gap-12 bg-white pb-20 min-h-screen font-sans">
        <header class="max-w-4xl mx-auto px-4 pt-12 text-center">
            <h1 class="text-3xl md:text-4xl font-extrabold text-[#071D3D] mb-6">
                {{ article.title }}
            </h1>
            <div class="text-left mb-8">
                <p class="text-sm font-bold text-[#071D3D]">{{ article.author }}</p>
                <p class="text-xs text-gray-400 font-medium">{{ article.date }}</p>
            </div>
        </header>

        <div class="max-w-5xl mx-auto px-4 mb-12">
            <div class="rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img :src="article.mainImage" class="w-full h-[300px] md:h-[550px] object-cover" />
            </div>
        </div>

        <article class="max-w-4xl mx-auto px-4 space-y-6 text-gray-600 leading-relaxed text-sm md:text-base">
            <p v-for="(p, index) in article.content" :key="index">
                {{ p }}
            </p>

            <div class="pt-8 text-xs text-gray-400 font-medium">
                <p>Sumber artikel: FIBA</p>
                <p>Penulis: {{ article.author }}</p>
            </div>
        </article>

        <section class="max-w-5xl mx-auto px-4 mt-20">
            <h2 class="text-2xl font-extrabold text-[#071D3D] mb-10">Artikel lainnya</h2>

            <div class="flex flex-col lg:flex-row items-center gap-6">
                <div class="flex flex-col md:flex-row gap-6 flex-grow">
                    <div v-for="rel in relatedArticles" :key="rel.title"
                        class="bg-white border border-gray-100 rounded-[2rem] shadow-sm overflow-hidden flex flex-col w-full md:w-[350px] hover:shadow-md transition-shadow">
                        <img :src="rel.image" class="h-48 w-full object-cover" />
                        <div class="p-6">
                            <span class="text-[10px] font-bold text-blue-700 uppercase tracking-widest mb-3 block">
                                {{ rel.category }}
                            </span>
                            <h3 class="font-bold text-[#071D3D] text-lg mb-2 leading-tight">
                                {{ rel.title }}
                            </h3>
                            <p class="text-xs text-gray-400 line-clamp-2 mb-6 font-medium">
                                {{ rel.excerpt }}
                            </p>
                            <div
                                class="flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase pt-4 border-t border-gray-50">
                                <span>oleh {{ rel.author }}</span>
                                <span>{{ rel.date }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <button
                    class="bg-[#071D3D] text-white flex items-center gap-3 px-8 py-4 rounded-2xl font-bold shadow-xl shadow-blue-900/20 active:scale-95 transition-all">
                    Lainnya
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"
                            d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </button>
            </div>
        </section>
    </div>
    <Footer />
</template>
