
<script setup lang="ts">
import { Button } from '@/components/ui/button'
import Navbar from '@/components/layout/Navbar.vue'
</script>

<template>
  <div class="min-h-screen">
    <Navbar />

    <main class="flex flex-col items-center justify-center min-h-[70vh] gap-6">
      <h1 class="text-4xl font-bold text-pink-500">
        Personas,rarezas y otras formas de existir.
      </h1>

      <p class="text-lg text-center">
        Bienvenido a mi universo creativo.
      </p>

      <Button>
        Descubrir mi obra
      </Button>
    </main>
  </div>
</template>
