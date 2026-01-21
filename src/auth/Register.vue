<template>
    <NavbarAuth />

    <div class="flex lg:flex-row flex-col bg-slate-100 min-h-screen">
        <div class="flex flex-col flex-1 items-center gap-6 md:gap-10 mb-10 px-4 sm:px-6 pt-10 lg:pt-24">

            <h1 class="font-bold text-gray-800 text-3xl md:text-4xl text-center">
                Buat Akun
            </h1>

            <div class="flex gap-4 md:gap-6">
                <button
                    class="flex justify-center items-center bg-white shadow rounded-full w-16 md:w-24 h-16 md:h-24 hover:scale-105 transition">
                    <svg class="w-10 md:w-20 h-10 md:h-20" viewBox="0 0 48 48">
                        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.1 29.3 35 24 35c-6.1 0-11-4.9-11-11s4.9-11 11-11c2.8 0 5.3 1 7.2 2.7l5.7-5.7C33.4 6.5 28.9 4.5 24 4.5 12.6 4.5 3.5 13.6 3.5 25S12.6 45.5 24 45.5 44.5 36.4 44.5 25c0-1.5-.2-3-.9-4.5z" />
                        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c2.8 0 5.3 1 7.2 2.7l5.7-5.7C33.4 6.5 28.9 4.5 24 4.5c-7.9 0-14.8 4.4-18.7 10.2z" />
                        <path fill="#4CAF50" d="M24 45.5c5.1 0 9.8-1.9 13.4-5.1l-6.2-5.1c-1.7 1.2-3.9 1.9-7.2 1.9-5.3 0-9.7-3.6-11.3-8.5l-6.5 5c3.8 7.4 11.4 11.8 17.8 11.8z" />
                        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 2.8-3.3 5-6.3 6.3l.1.1 6.2 5.1C34.9 39.8 44.5 34 44.5 25c0-1.5-.2-3-.9-4.5z" />
                    </svg> 
                </button>

                <button
                    class="flex justify-center items-center bg-[#1877F2] shadow rounded-full w-16 md:w-24 h-16 md:h-24 hover:scale-105 transition">
                    <svg class="fill-white w-8 md:w-14 h-8 md:h-14" viewBox="0 0 24 24">
                        <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.406.593 24 1.325 24h11.495v-9.294H9.691V11.01h3.129V8.309c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24h-1.918c-1.504 0-1.795.715-1.795 1.763v2.31h3.587l-.467 3.696h-3.12V24h6.116C23.406 24 24 23.406 24 22.674V1.326C24 .593 23.406 0 22.675 0z" />
                    </svg>
                </button>

                <button
                    class="flex justify-center items-center bg-black shadow rounded-full w-16 md:w-24 h-16 md:h-24 hover:scale-105 transition">
                    <svg class="fill-white w-8 md:w-14 h-8 md:h-14" viewBox="0 0 24 24">
                        <path d="M12.5 0h3.1c.3 2.3 1.7 4.2 4.4 4.4v3.1c-1.7.1-3.3-.5-4.4-1.3v6.6c0 3.3-2.7 6-6 6s-6-2.7-6-6 2.7-6 6-6c.3 0 .6 0 .9.1v3.4c-.3-.1-.6-.2-.9-.2-1.4 0-2.6 1.2-2.6 2.6s1.2 2.6 2.6 2.6 2.6-1.2 2.6-2.6V0z" />
                    </svg>
                </button>
            </div>

            <div class="flex items-center gap-4 w-full max-w-md">
                <div class="flex-1 bg-gray-300 h-px"></div>
                <span class="text-gray-500 text-xs md:text-sm whitespace-nowrap">
                    atau gunakan email
                </span>
                <div class="flex-1 bg-gray-300 h-px"></div>
            </div>

            <div class="flex flex-col gap-4 w-full max-w-md">
                <div class="relative">
                    <input type="text" placeholder="Username"
                        class="bg-white shadow-sm pr-12 pl-4 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 w-full h-[55px] md:h-[70px] text-sm md:text-base" />
                    <div class="top-1/2 right-3 absolute -translate-y-1/2 pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M5.121 17.804A6 6 0 0112 15a6 6 0 016.879 2.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                </div>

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

                <button class="bg-[#072243] hover:bg-[#0a2d5c] rounded-md w-full h-[55px] md:h-[60px] font-semibold text-white active:scale-95 transition">
                    Daftar
                </button>
            </div>

            <div class="flex flex-col items-center gap-2 my-4 md:my-8 w-full max-w-md text-center">
                <p class="text-gray-800 text-sm md:text-base">
                    Sudah Memiliki Akun? Silahkan Masuk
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
            <img src="../assets/auth/image1.png" alt="background" class="w-full h-full object-cover" />

            <div class="absolute inset-0 flex flex-col justify-start items-center gap-24 bg-black/10 px-10 pt-24">
                <div class="text-center">
                    <h1 class="drop-shadow-lg font-bold text-white text-4xl lg:text-5xl">Selamat Datang Kembali</h1>
                    <p class="drop-shadow-md mt-4 max-w-md text-white text-lg">
                        Untuk tetap terhubung dengan kami, silahkan masuk dengan akun anda
                    </p>
                </div>

                <button
                    class="bg-[#072243] hover:bg-[#0a2d5c] shadow-xl rounded-md w-64 h-[60px] font-semibold text-white active:scale-95 transition">
                    Masuk
                </button>
            </div>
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