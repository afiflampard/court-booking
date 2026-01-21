<script setup>
import { ref, onMounted, computed } from 'vue'
import Navbar from '../../components/Navbar.vue'
import img1 from '../../assets/carousel/img.png'
import img2 from '../../assets/carousel/image3.png'
import Footer from '../../components/Footer.vue'

const slides = [
    { src: img1, content: true },
    { src: img2, content: false }
]

const currentSlide = ref(0)
let interval = null

const goToSlide = (index) => {
    currentSlide.value = index
}
const reviews = [
    { name: "Andi", review: "Platform Field Indonesia sangat membantu saya mencari lapangan dengan cepat!", icon_profile: "https://i.pravatar.cc/40" },
    { name: "Budi", review: "Booking lapangan jadi mudah dan praktis. Sangat direkomendasikan!", icon_profile: "https://i.pravatar.cc/40" },
    { name: "Citra", review: "Data lapangan selalu update dan akurat. Sangat memudahkan.", icon_profile: "https://i.pravatar.cc/40" },
    { name: "Dewi", review: "Pengalaman booking sangat lancar dan nyaman.", icon_profile: "https://i.pravatar.cc/40" },
    { name: "Eko", review: "Review lapangan lengkap dan terpercaya.", icon_profile: "https://i.pravatar.cc/40" },
    { name: "Fajar", review: "Aplikasi sangat user-friendly dan cepat.", icon_profile: "https://i.pravatar.cc/40" }
]

const currentPage = ref(0)
const cardsPerPage = 3
const totalPages = Math.ceil(reviews.length / cardsPerPage)

const currentCards = computed(() => {
    const start = currentPage.value * cardsPerPage
    return reviews.slice(start, start + cardsPerPage)
})

const prevPage = () => {
    currentPage.value = (currentPage.value - 1 + totalPages) % totalPages
}

const nextPage = () => {
    currentPage.value = (currentPage.value + 1) % totalPages
}

onMounted(() => {
    interval = setInterval(() => {
        currentSlide.value = (currentSlide.value + 1) % slides.length
    }, 3000)
})
</script>

<template>
    <Navbar />

    <div class="flex flex-col gap-8 md:gap-16 pt-6 overflow-x-hidden">
        
        <div class="relative shadow-lg mx-auto md:rounded-lg w-full max-w-6xl h-[350px] md:h-[500px] overflow-hidden">
            <div v-for="(slide, index) in slides" :key="index" class="absolute inset-0 transition-opacity duration-700"
                :class="currentSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0'">
                <div class="bg-cover bg-center w-full h-full" :style="{ backgroundImage: `url(${slide.src})` }"></div>

                <div v-if="slide.content"
                    class="z-20 absolute inset-0 flex flex-col justify-center items-center bg-black/40 px-6 text-center">
                    <h1 class="font-bold text-white text-3xl md:text-5xl leading-tight">Gebrakan Era Digital</h1>
                    <p class="mt-4 max-w-xl text-white text-sm md:text-base">Jadilah bagian dari revolusi digital bersama kami</p>
                    <button class="bg-[#072243] hover:bg-[#0a2d5c] mt-6 px-6 py-3 rounded-md font-semibold text-white active:scale-95 transition">
                        Mulai Sekarang
                    </button>
                </div>
            </div>

            <div class="bottom-4 left-1/2 z-30 absolute flex gap-2 -translate-x-1/2 transform">
                <span v-for="(slide, index) in slides" :key="index" @click="goToSlide(index)" :class="[
                    'w-2 h-2 md:w-3 md:h-3 rounded-full cursor-pointer transition-all duration-300',
                    currentSlide === index ? 'bg-white' : 'bg-white/50'
                ]"></span>
            </div>
        </div>

        <div class="relative flex flex-col bg-[#072243] lg:bg-transparent w-full h-auto lg:h-[270px] overflow-hidden">
            <img src="../../assets/carousel/image4.png" alt="background" class="hidden lg:block w-full h-full object-cover" />

            <div class="lg:absolute inset-0 flex flex-col justify-center items-center gap-4 md:gap-6 p-6 md:p-10">
                <h2 class="font-bold text-white text-xl md:text-4xl text-center">
                    Cari Lapangan Terdekat dan Terbaik
                </h2>
                <div class="flex lg:flex-row flex-col gap-3 w-full max-w-5xl">
                    <div class="relative flex-1">
                        <select class="bg-white px-4 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 w-full h-12 text-sm appearance-none">
                            <option disabled selected>Cabang Olahraga</option>
                            <option>Sepak Bola</option>
                            <option>Basket</option>
                        </select>
                        <div class="right-3 absolute inset-y-0 flex items-center text-gray-500 pointer-events-none">▼</div>
                    </div>
                    <div class="relative flex-1">
                        <select class="bg-white px-4 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 w-full h-12 text-sm appearance-none">
                            <option disabled selected>Lokasi</option>
                            <option>Surabaya</option>
                        </select>
                        <div class="right-3 absolute inset-y-0 flex items-center text-gray-500 pointer-events-none">▼</div>
                    </div>
                    <input type="date" class="flex-1 bg-white px-4 border border-gray-300 rounded-md h-12 text-sm" />
                    <button class="flex justify-center items-center gap-2 bg-[#AAF40C] lg:bg-[#072243] hover:opacity-90 px-8 py-2 rounded-md h-12 font-bold text-black lg:text-white transition">
                        Temukan
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>

        <div class="px-6">
            <div class="flex justify-center items-center mb-10 text-center">
                <h1 class="font-bold text-gray-600 text-2xl md:text-4xl leading-snug">
                    Kenapa memilih <span class="text-black">Field Indonesia?</span>
                </h1>
            </div>

            <div class="flex lg:flex-row flex-col gap-10 mx-auto max-w-6xl">
                <div class="flex flex-col flex-1 gap-4 md:gap-6">
                    <div class="justify-items-center gap-4 md:gap-8 grid grid-cols-2">
                        <div class="flex flex-col justify-center items-center bg-white shadow-xl p-4 rounded-xl w-full max-w-[180px] -translate-y-2 transform">
                            <img src="../../assets/beranda/image4.png" alt="icon" class="mb-2 w-10 md:w-12 h-10 md:h-12" />
                            <p class="font-medium text-gray-600 text-xs md:text-sm text-center">Mudah dan Praktis</p>
                        </div>
                        <div class="flex flex-col justify-center items-center bg-white shadow-xl p-4 border-[#072243] border-t-4 rounded-xl w-full max-w-[180px] translate-y-2 transform">
                            <img src="../../assets/beranda/image2.png" alt="icon" class="mb-2 w-10 md:w-12 h-10 md:h-12" />
                            <p class="font-medium text-gray-600 text-xs md:text-sm text-center">Data Valid</p>
                        </div>
                        <div class="flex flex-col justify-center items-center bg-white shadow-xl p-4 rounded-xl w-full max-w-[180px] -translate-y-2 transform">
                            <img src="../../assets/beranda/image3.png" alt="icon" class="mb-2 w-10 md:w-12 h-10 md:h-12" />
                            <p class="font-medium text-gray-600 text-xs md:text-sm text-center">Sistem Cerdas</p>
                        </div>
                        <div class="flex flex-col justify-center items-center bg-white shadow-xl p-4 border-[#072243] border-t-4 rounded-xl w-full max-w-[180px] translate-y-2 transform">
                            <img src="../../assets/beranda/image1.png" alt="icon" class="mb-2 w-10 md:w-12 h-10 md:h-12" />
                            <p class="font-medium text-gray-600 text-xs md:text-sm text-center">Cashless</p>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col flex-1 justify-center items-center lg:items-start lg:text-left text-center">
                    <p class="mb-8 text-gray-700 text-lg md:text-xl leading-relaxed">
                        Platform digital kami mempermudah pemain untuk melihat ketersediaan lapangan, membooking serta
                        bertransaksi secara online, kapanpun dan dimanapun.
                    </p>
                    <button class="bg-[#072243] hover:bg-[#0a2d5c] shadow-lg px-10 py-4 rounded-lg font-bold text-white active:scale-95 transition">
                        Booking Sekarang
                    </button>
                </div>
            </div>
        </div>

        <div class="relative flex flex-col gap-6 bg-gradient-to-b from-[#033B72] to-[#011a33] py-12 w-full overflow-hidden">
            <h1 class="px-4 font-bold text-white text-2xl md:text-4xl text-center">
                Review Pengguna Field Indonesia
            </h1>
            
            <div class="relative flex justify-center items-center px-4">
                <button @click="prevPage" class="hidden md:block left-4 z-20 absolute bg-white/20 hover:bg-white shadow-lg p-3 rounded-full text-white hover:text-black transition">
                    ◀
                </button>
                <button @click="nextPage" class="hidden md:block right-4 z-20 absolute bg-white/20 hover:bg-white shadow-lg p-3 rounded-full text-white hover:text-black transition">
                    ▶
                </button>

                <div class="flex md:flex-row flex-col justify-center items-center gap-6 w-full max-w-6xl">
                    <div v-for="(review, index) in currentCards" :key="index"
                        class="flex flex-col justify-between bg-white shadow-2xl p-6 rounded-2xl w-full md:w-[320px] h-48 transition-all hover:-translate-y-2">
                        <p class="text-gray-600 text-sm italic leading-relaxed">"{{ review.review }}"</p>
                        <div class="flex items-center gap-3 mt-4 pt-4 border-t">
                            <img :src="review.icon_profile" alt="Profile" class="border-2 border-blue-100 rounded-full w-10 h-10" />
                            <h3 class="font-bold text-gray-900 text-sm">{{ review.name }}</h3>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="md:hidden flex justify-center gap-2 mt-4">
                <div v-for="i in totalPages" :key="i" @click="currentPage = i-1" 
                     :class="currentPage === i-1 ? 'bg-white w-6' : 'bg-white/30 w-2'" 
                     class="rounded-full h-2 transition-all cursor-pointer"></div>
            </div>
        </div>

        <div class="flex lg:flex-row flex-col items-center gap-8 mx-auto px-6 max-w-7xl">
            <div class="flex flex-1 justify-center order-2 lg:order-1">
                <img src="../../assets/beranda/asnawi.png" alt="Asnawi" class="drop-shadow-2xl w-full max-w-md h-auto object-contain">
            </div>
            <div class="flex flex-col flex-1 justify-center items-center lg:items-start gap-4 order-1 lg:order-2 lg:text-left text-center">
                <h2 class="font-bold text-[#428DB5] text-xl md:text-2xl uppercase tracking-widest">New Features !</h2>
                <h1 class="font-extrabold text-black text-3xl md:text-5xl leading-tight">Ayo Cari & Daftarkan Timmu dalam Kompetisi</h1>
                <button class="bg-[#072243] hover:bg-[#357ABD] shadow-xl hover:shadow-2xl px-8 py-4 rounded-xl font-bold text-white text-lg active:scale-95 transition-all">
                    Cari Kompetisi Sekarang
                </button>
            </div>
        </div>

    </div>
    <Footer />
</template>
