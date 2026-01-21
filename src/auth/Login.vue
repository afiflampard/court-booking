<template>
    <NavbarAuth />

    <div class="flex lg:flex-row flex-col bg-slate-100 min-h-screen">
        <div class="flex flex-col flex-1 items-center gap-6 md:gap-10 mb-10 px-4 sm:px-6 pt-10 lg:pt-24">

            <h1 class="font-bold text-gray-800 text-3xl md:text-4xl text-center">
                Selamat Datang
            </h1>

            <p class="max-w-md text-gray-600 text-center">
                Ribuan orang telah merasakan pengalaman seru berolahraga bersama kami. Sekarang giliran kamu!
            </p>

            <div class="flex items-center gap-4 w-full max-w-md">
                <div class="flex-1 bg-gray-300 h-px"></div>
                <span class="text-gray-500 text-xs md:text-sm whitespace-nowrap">
                    Login menggunakan Akun
                </span>
                <div class="flex-1 bg-gray-300 h-px"></div>
            </div>

            <div class="flex flex-col gap-4 w-full max-w-md">
                <div class="relative">
                    <input type="email" placeholder="Email"
                        class="bg-white shadow-sm pr-12 pl-4 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 w-full h-[55px] md:h-[70px] text-sm md:text-base" />
                    <div class="top-1/2 right-3 absolute -translate-y-1/2 pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m0 0v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8m18 0L12 13 3 8" />
                        </svg>
                    </div>
                </div>

                <div class="relative">
                    <input :type="showPassword ? 'text' : 'password'" placeholder="Password"
                        class="bg-white shadow-sm pr-12 pl-4 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 w-full h-[55px] md:h-[70px] text-sm md:text-base" />
                    <button type="button" @click="togglePassword" class="top-1/2 right-3 absolute p-1 text-gray-400 -translate-y-1/2">
                        <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.958 9.958 0 012.694-3.438M6.927 6.927a9.959 9.959 0 014.073-1.927M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 3l18 18" />
                        </svg>
                    </button>
                </div>

                <p class="text-gray-800 text-sm md:text-base text-center">
                    Lupa Password?
                    <a href="#" class="font-bold text-[#072243] underline">Klik Disini</a>
                </p>

                <button class="bg-[#072243] hover:bg-[#0a2d5c] rounded-md w-full h-[55px] md:h-[60px] font-semibold text-white active:scale-95 transition">
                    Login
                </button>
            </div>

            <div class="flex flex-col items-center gap-2 mb-4 md:mb-8 w-full max-w-md text-center">
                 <p class="text-gray-800 text-sm md:text-base text-center">
                    Belum Punya Akun? Yuk Daftar
                    <a href="#" class="font-bold text-[#072243] underline">Disini</a>
                </p>
                <div class="my-4 border-gray-300 border-t w-full"></div>
                <p class="font-medium text-gray-800">
                    Download Aplikasi
                </p>
                <button class="hover:opacity-80 mt-2 transition">
                    <img src="../assets/auth/image2.png" alt="Google Play" class="h-10 md:h-12 object-contain" />
                </button>
            </div>
        </div>

        <div class="hidden relative lg:flex lg:flex-1 min-h-screen">
            <img src="../assets/auth/kanan.png" alt="background" class="w-full h-full object-cover" />
        </div>
    </div>
</template>


<script setup>
import NavbarAuth from '../components/Navbar_auth.vue'
import { ref } from 'vue'

const selectedRole = ref('user')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const agree = ref(false)

const togglePassword = () => showPassword.value = !showPassword.value
const toggleConfirmPassword = () => showConfirmPassword.value = !showConfirmPassword.value
</script>