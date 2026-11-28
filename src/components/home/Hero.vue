

<script setup lang="ts">
import FloatingDecor from '@/components/decorative/FloatingDecor.vue';

</script>

<template>
  <section class="relative flex min-h-[75vh] flex-col items-center justify-center px-[5%] text-center">


    <floating-decor/>
    <div
  class="absolute right-[5%] top-[15%] z-10 rotate-12 rounded-full border-2 border-black bg-[#8cf74e] px-6 py-5 text-center shadow-[4px_4px_0px_#000] shadow-pink-600 md:right-[12%]"
>
  <span class="block text-xs font-black uppercase tracking-widest">
    Art is
  </span>

  <span class="block text-2xl font-black text-red-600 leading-none">
    NOT
  </span>

  <span class="block text-xs font-black uppercase tracking-widest">
    perfect ♥
  </span>
</div>

    <p class="mb-6 text-sm font-bold uppercase text-purple-600 tracking-[0.3em]">
      ꩜ ARTIST IN PROGRESS ꩜
    </p>

    <h1 class="text-4xl font-black leading-[0.95] tracking-tighter color text-[#007F86] sm:text-5xl md:text-7xl lg:text-9xl">
      PERSONAS,
      <br />
      RAREZAS &
      <br />
      OTRAS FORMAS
      <br />
      DE EXISTIR.
    </h1>

    <p class="mt-8 max-w-xl text-lg md:text-2xl">
      Un universo de retratos, color, contradicciones y cosas un poco extrañas.
    </p>

    <a
      href="/#/obra"
      class="mt-10 rounded-full border-2 border-black px-8 py-4 font-bold text-black bg-gradient-to-r from-pink-600 via-yellow-300 to-teal-400 transition-all duration-300 hover:bg-pink-600 hover:text-lime-700 hover:shadow-2xl shadow-blue-700 "
    >
   
       DESCUBREME
    </a>

  </section>
</template>


