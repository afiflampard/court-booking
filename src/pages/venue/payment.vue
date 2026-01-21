<script setup>
import Navbar from '../../components/Navbar.vue';
import Footer from '../../components/Footer.vue';
import { ref, computed } from 'vue'

const isModalOpen = ref(false)

const bookingDetails = ref({
    venueName: 'GOR Basket Amungrogo',
    location: 'Semaki, Umbulharjo, Yogyakarta',
    rating: 4.53,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800',
    orderDate: '15 Oktober 2023',
    startTime: '08.00 WIB',
    endTime: '11.06 WIB',
    originalPrice: 90000,
    discountPercent: 50
})

const form = ref({
    name: 'Mawar',
    email: 'mawar@gmail.com',
    phone: '0896000000',
    startTime: '',
    endTime: ''
})

const discountAmount = computed(() => (bookingDetails.value.originalPrice * bookingDetails.value.discountPercent) / 100)
const totalPrice = computed(() => bookingDetails.value.originalPrice - discountAmount.value)

const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(value).replace('Rp', 'Rp.')
}

const handlePayment = () => {
    // Validasi sederhana bisa ditaruh di sini
    isModalOpen.value = true
}

const closeModal = () => {
    isModalOpen.value = false
}

const handleCancel = () => {
    alert("Pesanan dibatalkan");
}
</script>

<template>
    <Navbar />
    
    <div class="bg-[#FBFBFE] min-h-screen font-sans">
        <div class="max-w-7xl mx-auto px-4 py-12">
            <div class="flex flex-col lg:flex-row gap-12">
                
                <div class="flex-1 space-y-8">
                    <div>
                        <h1 class="text-4xl font-extrabold text-[#071D3D] tracking-tight">Konfirmasi Pemesanan</h1>
                        <p class="text-gray-500 mt-2 text-lg">Lengkapi data diri Anda untuk menyelesaikan reservasi.</p>
                    </div>

                    <div class="space-y-6">
                        <div class="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-8">
                            <h3 class="text-xl font-bold text-[#071D3D] flex items-center gap-3">
                                <span class="w-2 h-8 bg-[#071D3D] rounded-full"></span>
                                Informasi Kontak
                            </h3>
                            
                            <div class="grid grid-cols-1 gap-6">
                                <div class="flex flex-col gap-2">
                                    <label class="text-sm font-bold text-gray-500 ml-1">Nama Lengkap</label>
                                    <input v-model="form.name" type="text" placeholder="Masukkan nama sesuai KTP" 
                                        class="w-full bg-gray-50/50 p-5 rounded-2xl border border-gray-200 focus:border-[#071D3D] focus:bg-white outline-none font-semibold transition-all shadow-inner" />
                                </div>
                                
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div class="flex flex-col gap-2">
                                        <label class="text-sm font-bold text-gray-500 ml-1">Alamat Email</label>
                                        <input v-model="form.email" type="email" placeholder="contoh@email.com" 
                                            class="w-full bg-gray-50/50 p-5 rounded-2xl border border-gray-200 focus:border-[#071D3D] focus:bg-white outline-none font-semibold transition-all shadow-inner" />
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label class="text-sm font-bold text-gray-500 ml-1">Nomor WhatsApp</label>
                                        <input v-model="form.phone" type="tel" placeholder="0812..." 
                                            class="w-full bg-gray-50/50 p-5 rounded-2xl border border-gray-200 focus:border-[#071D3D] focus:bg-white outline-none font-semibold transition-all shadow-inner" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-8">
                            <h3 class="text-xl font-bold text-[#071D3D] flex items-center gap-3">
                                <span class="w-2 h-8 bg-[#071D3D] rounded-full"></span>
                                Jadwal Penggunaan
                            </h3>
                            
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div class="flex flex-col gap-2">
                                    <label class="text-sm font-bold text-gray-500 ml-1">Tanggal</label>
                                    <div class="w-full bg-slate-100 p-5 rounded-2xl border border-slate-200 text-[#071D3D] font-bold">
                                        {{ bookingDetails.orderDate }}
                                    </div>
                                </div>
                                <div class="flex flex-col gap-2">
                                    <label class="text-sm font-bold text-gray-500 ml-1">Jam Mulai</label>
                                    <input v-model="form.startTime" type="text" placeholder="08:00" class="w-full bg-white p-5 rounded-2xl border border-gray-200 focus:border-[#071D3D] outline-none font-semibold transition-all" />
                                </div>
                                <div class="flex flex-col gap-2">
                                    <label class="text-sm font-bold text-gray-500 ml-1">Jam Selesai</label>
                                    <input v-model="form.endTime" type="text" placeholder="10:00" class="w-full bg-white p-5 rounded-2xl border border-gray-200 focus:border-[#071D3D] outline-none font-semibold transition-all" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="flex flex-col md:flex-row gap-4 pt-6">
                        <button 
                            @click="handlePayment"
                            class="flex-[2] bg-[#071D3D] hover:bg-[#0a2a5a] text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-[#071D3D]/20 active:scale-[0.98]">
                            Konfirmasi & Bayar Sekarang
                        </button>
                        <button 
                            @click="handleCancel" 
                            class="flex-1 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border-2 border-red-100 hover:border-red-600 font-bold py-5 rounded-2xl transition-all active:scale-[0.98]">
                            Batalkan Pesanan
                        </button>
                    </div>
                </div>

                <div class="w-full lg:w-[400px]">
                    <div class="sticky top-8 bg-white rounded-[2.5rem] p-8 shadow-xl shadow-gray-200/40 border border-gray-50">
                        <h2 class="text-2xl font-bold text-[#071D3D] leading-tight mb-6">{{ bookingDetails.venueName }}</h2>

                        <div class="relative rounded-3xl overflow-hidden mb-6 aspect-square max-h-64 mx-auto w-full">
                            <img :src="bookingDetails.image" class="w-full h-full object-cover" />
                            <div class="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-2xl flex items-center gap-1.5 shadow-md">
                                <span class="text-orange-500 font-black text-sm">★ {{ bookingDetails.rating }}</span>
                            </div>
                        </div>

                        <div class="flex gap-4 mb-8 items-start">
                            <div class="bg-blue-50 p-3 rounded-2xl text-blue-600 flex-shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <p class="text-sm text-gray-500 font-semibold leading-relaxed">{{ bookingDetails.location }}</p>
                        </div>

                        <div class="space-y-4 border-t border-dashed border-gray-200 pt-6">
                            <div class="flex justify-between items-center text-sm font-bold">
                                <span class="text-gray-400">Harga Sesi</span>
                                <span class="text-[#071D3D]">{{ formatCurrency(bookingDetails.originalPrice) }}</span>
                            </div>

                            <div class="flex justify-between items-center text-sm font-bold">
                                <span class="text-gray-400">Diskon ({{ bookingDetails.discountPercent }}%)</span>
                                <span class="text-red-500">-{{ formatCurrency(discountAmount) }}</span>
                            </div>

                            <div class="bg-slate-50 p-6 rounded-3xl flex justify-between items-center mt-6 border border-slate-100">
                                <span class="text-[#071D3D] font-extrabold text-lg uppercase tracking-tight">Total</span>
                                <span class="text-[#071D3D] font-black text-2xl tracking-tight">{{ formatCurrency(totalPrice) }}</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        <Transition name="fade">
            <div v-if="isModalOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <div @click="closeModal" class="absolute inset-0 bg-[#071D3D]/60 backdrop-blur-sm"></div>

                <div class="relative bg-white w-full max-w-md rounded-[3rem] p-10 shadow-2xl overflow-hidden animate-modal-up">
                    <div class="text-center space-y-6">
                        <div class="space-y-2">
                            <h3 class="text-2xl font-black text-[#071D3D]">Pembayaran QRIS</h3>
                            <p class="text-gray-500 font-semibold text-sm leading-relaxed px-4">
                                Scan QR Code di bawah untuk menyelesaikan transaksi reservasi Anda.
                            </p>
                        </div>

                        <div class="bg-slate-50 p-6 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                            <div class="bg-white p-4 rounded-3xl shadow-inner aspect-square flex items-center justify-center">
                                <img 
                                    src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=SAMUDRA-GOR-BASKET-PAYMENT" 
                                    alt="QRIS Barcode" 
                                    class="w-full h-full object-contain"
                                />
                            </div>
                        </div>

                        <div class="space-y-4 pt-4">
                            <div class="flex justify-between items-center px-4">
                                <span class="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em]">Total Tagihan</span>
                                <span class="text-[#071D3D] font-black text-2xl tracking-tighter">{{ formatCurrency(totalPrice) }}</span>
                            </div>

                            <div class="space-y-3">
                                <button @click="closeModal" 
                                    class="w-full bg-[#071D3D] text-white font-bold py-5 rounded-2xl hover:bg-[#0a2a5a] transition-all shadow-lg active:scale-95">
                                    Saya Sudah Bayar
                                </button>
                                
                                <button @click="closeModal" 
                                    class="w-full bg-transparent text-gray-400 font-bold py-2 text-sm hover:text-red-500 transition-colors">
                                    Batalkan & Tutup
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </div>

    <Footer />
</template>

<style scoped>
/* Animasi Fade untuk Overlay */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Animasi Slide Up untuk Box Modal */
@keyframes modal-up {
  from {
    transform: translateY(30px) scale(0.95);
    opacity: 0;
  }
  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

.animate-modal-up {
  animation: modal-up 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Custom Scrollbar jika diperlukan */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-thumb {
  background: #E2E8F0;
  border-radius: 10px;
}
</style>