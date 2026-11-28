
<script setup lang="ts">
import Navbar from '@/components/layout/Navbar.vue'
</script>

<template>
  <div class="min-h-screen">
    <Navbar />

    <main class="px-[5%] py-16 md:py-24">
      <section class="grid grid-cols-1 gap-16 md:grid-cols-2 md:items-start">

        <!-- Texto de presentación -->
        <div>
          <p class="mb-6 text-sm font-bold uppercase tracking-[0.3em] animate-bounce">
            ¿Tienes algo en mente?
          </p>

          <h1 class="text-6xl font-black leading-[0.9] tracking-tighter md:text-8xl">
            HABLEMOS
            <span class="text-[#007F86] animate-pulse">!</span>
          </h1>

          <p class="mt-8 max-w-lg text-xl leading-relaxed">
            Ideas, proyectos, colaboraciones, encargos o simplemente
            ganas de decir hola. Estoy al otro lado.
          </p>

          <div class="mt-12 border-t-2 border-black pt-6">
            <p class="text-sm font-bold uppercase tracking-widest">
              También puedes encontrarme por aquí
            </p>

            <a
              href="https://www.instagram.com/sor.laurence/"
              target="_blank"
              class="mt-4 inline-block text-2xl font-black underline decoration-[#007F86] decoration-4 underline-offset-4 transition hover:text-[#007F86]"
            >
             MI INSTAGRAM 
            </a>
          </div>
        </div>

        <!-- Formulario -->
        <div class="border-2 border-black bg-[#19bbca] p-6 md:p-10">
          <form class="flex flex-col gap-6">

            <div>
              <label class="mb-2 block font-bold uppercase text-sm">
                Tu nombre
              </label>
              <input
                type="text"
                placeholder="¿Cómo te llamas?"
                class="w-full border-2 border-black bg-transparent px-4 py-3 outline-none placeholder:text-black/60 focus:bg-white"
              />
            </div>

            <div>
              <label class="mb-2 block font-bold uppercase text-sm">
                Tu correo
              </label>
              <input
                type="email"
                placeholder="tu@email.com"
                class="w-full border-2 border-black bg-transparent px-4 py-3 outline-none placeholder:text-black/60 focus:bg-white"
              />
            </div>

            <div>
              <label class="mb-2 block font-bold uppercase text-sm">
                ¿Qué tienes en mente?
              </label>
              <textarea
                rows="5"
                placeholder="Cuéntame un poco..."
                class="w-full resize-none border-2 border-black bg-transparent px-4 py-3 outline-none placeholder:text-black/60 focus:bg-white"
              ></textarea>
            </div>

            <button
              type="submit"
              class="border-2 border-black bg-black px-6 py-4 font-black uppercase text-white transition hover:bg-[#007F86] hover:text-black"
            >
             ✮ Enviar mensaje ✮
            </button>

          </form>
        </div>

      </section>
    </main>
  </div>
</template>
