
<script setup lang="ts">
import { ref, computed } from 'vue'
import { artworks } from '@/data/artworks'

const selectedCategory = ref('Todas')

const categories = computed(() => {
  return ['Todas', ...new Set(artworks.map(artwork => artwork.category))]
})

const filteredArtworks = computed(() => {
  if (selectedCategory.value === 'Todas') {
    return artworks
  }

  return artworks.filter(
    artwork => artwork.category === selectedCategory.value
  )
})
</script>


<template>
  <section id="obra" class="px-[5%] py-24">

    <div class="mb-12 flex flex-col gap-4">
      <p class="text-sm font-bold uppercase tracking-[0.3em]">
        Selección de trabajos
      </p>

      <div class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 class="text-5xl font-black leading-none tracking-tighter md:text-8xl">
          ALGUNAS
          <span class="text-[#007F86]">RAREZAS.</span>
        </h2>

        <p class="max-w-sm text-base md:text-lg">
          Pinturas, retratos y otras formas de hacer un poco el ridículo
          siendo humanos.
        </p>
      </div>
    </div>

    <div class="mb-8 flex flex-wrap gap-3">
        <button
            v-for="category in categories"
            :key="category"
            @click="selectedCategory = category"
            class="rounded-full border-2 border-black px-5 py-2 font-bold transition-all duration-300"
            :class="
            selectedCategory === category
                ? 'bg-orange-400 text-yellow-200'
                : 'bg-transparent hover:bg-[#18ddda] hover:text-black'
            "
        >
            {{ category }}
        </button>
   </div>

    <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

      <article
        v-for="artwork in filteredArtworks"
        :key="artwork.id"
        class="group overflow-hidden border-2 border-black transition-all duration-300 hover:-translate-y-2 hover:shadow-[8px_8px_0px_#000] shadow-yellow-200"
      >
        <div class="flex min-h-[300px] items-center justify-center bg-white/20">

          <img
            v-if="artwork.image"
            :src="artwork.image"
            :alt="artwork.title"
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <p v-else class="text-sm font-bold uppercase tracking-widest">
            Imagen próximamente
          </p>

        </div>

        <div class="flex items-center justify-between border-t-2 border-black p-4">
          <div>
            <h3 class="font-bold uppercase">
              {{ artwork.title }}
            </h3>
            <p class="text-sm">
              {{ artwork.category }} · {{ artwork.year }}
            </p>
          </div>

          <span class="text-xl transition-transform duration300 grop-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
        </div>
      </article>

    </div>

  </section>
</template>
