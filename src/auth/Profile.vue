<script setup>
import Navbar_auth from '../components/Navbar_auth.vue';
import { ref } from 'vue';

const user = ref({
  nama: 'Mawar',
  email: 'mawar@gmail.com',
  tanggalLahir: '16 feb 2000',
  alamat: 'Jl. Mawar',
  noHandphone: '0896000000',
  foto: 'https://i.pravatar.cc/40'
});

const saveChanges = () => {
  alert('Perubahan disimpan!');
};
</script>

<template>
    <Navbar_auth />
    <div class="min-h-screen w-full flex flex-col md:flex-row font-sans">
    
    <div class="w-full md:w-[60%] bg-[#F0F4F8] flex flex-col items-center py-12 px-6">
      <h2 class="text-[#071D3D] text-3xl font-black mb-8">Halo {{ user.nama }}</h2>
      
      <div class="relative mb-10">
        <div class="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
          <img :src="user.foto" alt="Profile" class="w-full h-full object-cover">
        </div>
      </div>

      <div class="w-full max-w-md space-y-4">
        <div v-for="(value, key) in user" :key="key">
          <div v-if="key !== 'foto'" class="relative group">
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center px-6 py-4 transition-all group-hover:shadow-md">
              <span class="text-gray-400 text-sm font-bold w-32 capitalize">{{ key.replace(/([A-Z])/g, ' $1') }}</span>
              <input 
                type="text" 
                v-model="user[key]"
                class="flex-grow bg-transparent text-right font-semibold text-gray-700 outline-none"
              >
              <button class="ml-4 text-blue-400 hover:text-blue-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <button 
        @click="saveChanges"
        class="mt-12 bg-[#071D3D] text-white px-16 py-4 rounded-xl font-black tracking-wide hover:bg-[#0a2a5a] transition-all active:scale-95 shadow-xl"
      >
        Simpan Perubahan
      </button>
    </div>

    <div class="w-full md:w-[40%] bg-gradient-to-b from-[#4A90E2] to-[#071D3D] flex flex-col items-center justify-center text-center p-12 text-white">
      
      <div class="mb-12">
        <h3 class="text-3xl font-light mb-1 tracking-tight">Akun kamu</h3>
        <h2 class="text-4xl font-black uppercase tracking-tighter">Sudah <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">PREMIUM</span></h2>
      </div>

      <div class="relative flex items-center justify-center mb-16">
        <div class="w-48 h-48 rounded-full border-[10px] border-white/20 flex items-center justify-center">
            <div class="relative text-white">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <div class="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-4">
                    <div class="w-4 h-12 bg-white/30 rounded-full rotate-12"></div>
                    <div class="w-4 h-12 bg-white/30 rounded-full -rotate-12"></div>
                </div>
            </div>
        </div>
      </div>

      <div class="space-y-6">
        <p class="text-xl font-bold tracking-wide">Olahraga Favorit :</p>
        <div class="flex gap-8 items-center justify-center">
          <div class="p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-all cursor-help" title="Basket">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <circle cx="12" cy="12" r="10" />
              <path d="M6.5 12h11M12 6.5v11M7.3 7.3l9.4 9.4M16.7 7.3l-9.4 9.4" />
            </svg>
          </div>
          <div class="p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-all cursor-help" title="Badminton">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path d="M12 2l4 10H8l4-10zM12 22v-5M9 17h6M12 12c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4z" />
            </svg>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
* {
  transition: all 0.3s ease;
}
input:focus {
  outline: none;
}
</style>