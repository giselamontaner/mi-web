
<script setup lang="ts">
import Navbar from '@/components/layout/Navbar.vue'
import Hero from '@/components/home/Hero.vue'
import ArtistIntro from '@/components/home/ArtistIntro.vue';
import Gallery from '@/components/portfolio/Gallery.vue';
</script>

<template>
  <div class="min-h-screen">
    <Navbar />
    <Hero />
    <ArtistIntro/>
    <Gallery/>
  </div>
</template>
