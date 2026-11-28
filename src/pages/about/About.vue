
<script setup lang="ts">
import Navbar from '@/components/layout/Navbar.vue'
</script>

<template>
  <div class="min-h-screen">
    <Navbar />

    <main class="px-[5%] py-20">
      <section class="mb-20">
        <p class="mb-6 text-sm font-bold uppercase tracking-[0.3em]">
          Detrás de los cuadros
        </p>

        <h1 class="text-6xl font-black leading-[0.9] tracking-tighter md:text-9xl">
          HOLA,
          <br />
          SOY 
          <span class="text-lime-600">GISELA.</span>
        </h1>

        <p class="mt-8 max-w-2xl text-xl leading-relaxed md:text-3xl">
          Pinto personas, cosas raras y todo aquello que no sé explicar
          de otra manera.
        </p>
      </section>

      <section class="grid grid-cols-1 gap-12 md:grid-cols-2">
        <div class="border-2 border-black p-8">
          <h2 class="mb-6 text-3xl font-black uppercase">
            ¿Qué hago?
          </h2>

          <p class="mb-4 text-lg leading-relaxed">
            Trabajo principalmente con pintura y dibujo. Me interesan
            las personas, sus gestos, sus contradicciones y esas pequeñas
            rarezas que las hacen únicas.
          </p>

          <p class="text-lg leading-relaxed">
            Me gusta exagerar, deformar, jugar con los colores y alejarme
            un poco de lo convencional. No busco que todo sea perfecto,
            prefiero que tenga algo que contar.
          </p>
        </div>

        <div class="border-2 border-black bg-[#b8d44a] p-8">
          <h2 class="mb-6 text-3xl font-black uppercase">
            ¿Qué me interesa?
          </h2>

          <p class="text-lg leading-relaxed">
            Lo humano, lo absurdo, la identidad, el humor, la vulnerabilidad
            y todas esas cosas que hacen que nadie sea completamente normal.
          </p>

          <p class="mt-4 text-lg leading-relaxed">
            Supongo que me gusta encontrar belleza en lo extraño y hacer
            que lo cotidiano parezca un poco menos cotidiano.
          </p>
        </div>
      </section>

      <section class="mt-20">
        <h2 class="mb-8 text-5xl font-black uppercase tracking-tighter md:text-7xl">
          NO PROMETO PERFECCIÓN.
        </h2>

        <p class="max-w-2xl text-xl leading-relaxed">
          Pero sí color, personajes, experimentos, ideas que se me van
          de las manos y muchas ganas de seguir creando.
        </p>
      </section>
    </main>
  </div>
</template>
