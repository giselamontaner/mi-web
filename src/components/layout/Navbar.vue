
<script setup lang="ts">
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from '@/components/ui/navigation-menu'
</script>

<template>
  <header class="w-full flex items-center justify-between gap-4 px-[5%] py-5 sm:flex-row">
    <a href="/" class="diamond-logo text-2xl font-black tracking-tighter text-black">
      GISELA<span class="text-pink-500">®</span>
    </a>

    <NavigationMenu>
      <NavigationMenuList class="flex-wrap justify-center gap-2 text-green-700">
        <NavigationMenuItem>
          <NavigationMenuLink href="/" class="bg-gradient-to-b from-yellow-200 via-teal-200 to-blue-400 font-bold border border-rown ">
            ❀Inicio
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink href="/#/obra" class="bg-gradient-to-b from-yellow-200 via-teal-200 to-blue-400 font-bold">
            ❀Obra
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink href="/#/sobre-mi" class="bg-gradient-to-b from-yellow-200 via-teal-200 to-blue-400 font-bold">
           ❀Sobre mí
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink href="/#/contacto" class="bg-gradient-to-b from-yellow-200 via-teal-200 to-blue-400 font-bold">
           ❀Contacto
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  </header>
</template>

<style scoped>
.diamond-logo {
  color: #111;
  position: relative;
  display: inline-block;
  text-shadow:
    0 0 1px #fff,
    1px 0 1px rgba(255,255,255,0.8);
}

.diamond-logo span {
  color: #ff4fa3;
}

/* Destellos de diamante */
.diamond-logo::after {
  content: "✧  ✦  ✧";
  position: absolute;
  inset: -8px -12px;
  color: white;
  font-size: 11px;
  letter-spacing: 8px;
  pointer-events: none;
  text-shadow:
    0 0 3px white,
    0 0 7px #e2ff4f,
    0 0 12px white;
  animation: diamond-sparkle 1.8s ease-in-out infinite;
}

@keyframes diamond-sparkle {
  0%, 100% {
    opacity: 0.15;
    transform: scale(0.85);
  }
  50% {
    opacity: 1;
    transform: scale(1.15);
  }
}
</style>