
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
    <a href="/" class="text-2xl font-black tracking-tighter text-black">
      GISELA<span class="text-pink-500">®</span>
    </a>

    <NavigationMenu>
      <NavigationMenuList class="flex-wrap justify-center gap-2">
        <NavigationMenuItem>
          <NavigationMenuLink href="/" class="font-bold">
            Inicio
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink href="/#/obra" class="font-bold">
            Obra
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink href="/#/sobre-mi" class="font-bold">
            Sobre mí
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink href="/#/contacto" class="font-bold">
            Contacto
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  </header>
</template>
