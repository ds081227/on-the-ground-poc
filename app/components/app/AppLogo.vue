<script setup lang="ts">
defineProps<{
  size?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <div class="flex items-center gap-2">
    <span
      class="font-serif font-bold leading-none text-white"
      :class="{
        'text-xl': size === 'sm',
        'text-2xl': !size || size === 'md',
        'text-4xl': size === 'lg',
      }"
    >落地</span>
    <span
      class="font-light tracking-widest uppercase text-stone-300"
      :class="{
        'text-[10px]': size === 'sm',
        'text-xs': !size || size === 'md',
        'text-sm': size === 'lg',
      }"
    >On The Ground</span>
  </div>
</template>
