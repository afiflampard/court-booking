<template>
  <nav class="z-50 relative bg-[#072243] shadow-md font-sans">
    <div class="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
      <div class="flex justify-between items-center h-16">

        <router-link
          to="/beranda"
          class="flex-shrink-0 font-bold text-white text-xl cursor-pointer"
        >
          Samudra.com
        </router-link>

        <div class="hidden md:flex items-center gap-2 lg:gap-4">
          <router-link
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            class="px-3 py-2 rounded text-white hover:text-indigo-300 text-sm lg:text-base transition-colors"
            active-class="font-semibold text-indigo-300"
          >
            {{ item.name }}
          </router-link>

          <div class="flex items-center ml-4 pl-4 border-white/20 border-l h-8">
            <router-link 
              to="/profile" 
              class="flex flex-col items-center group transition-all"
            >
               <img
                src="https://i.pravatar.cc/40"
                alt="Profile"
                class="border border-indigo-400 group-hover:border-white rounded-full w-8 h-8 object-cover transition-colors"
              />
              <span class="mt-0.5 text-[10px] text-white group-hover:text-indigo-300 leading-none">
                Afif
              </span>
            </router-link>
          </div>
        </div>

        <div class="md:hidden flex items-center">
          <button
            @click="isMenuOpen = !isMenuOpen"
            class="p-2 focus:outline-none text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <svg v-if="!isMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

      </div>
    </div>

    <transition name="slide">
      <div
        v-show="isMenuOpen"
        class="md:hidden bg-[#0a2d58] border-white/10 border-t overflow-hidden"
      >
        <div class="space-y-1 px-4 pt-2 pb-6">
          <router-link
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            class="block hover:bg-indigo-600 px-3 py-3 rounded-md font-medium text-white text-base transition"
            active-class="bg-indigo-600 text-white font-bold"
            @click="closeMenu"
          >
            {{ item.name }}
          </router-link>

          <router-link 
            to="/profile" 
            @click="closeMenu"
            class="flex items-center gap-4 mt-4 px-3 py-4 border-white/10 border-t hover:bg-white/5 rounded-xl transition-all"
          >
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              class="border-2 border-indigo-400 rounded-full w-12 h-12 object-cover"
            />
            <div class="flex flex-col">
              <p class="font-bold text-white text-base leading-tight">Afif</p>
              <p class="text-indigo-300 text-xs">afif@example.com</p>
              <span class="text-[10px] text-white/50 mt-1">Lihat Profil & Pengaturan</span>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 ml-auto text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const menuItems = [
  { name: 'Beranda', path: '/beranda' },
  { name: 'Venue', path: '/venue' },
  { name: 'Aktivitas', path: '/aktivitas' },
  { name: 'Blog', path: '/blog' },
]

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  max-height: 500px;
}
.slide-enter-from,
.slide-leave-to {
  max-height: 0;
  opacity: 0;
  transform: translateY(-20px);
}

.overflow-hidden {
  transition: max-height 0.35s ease;
}
</style>