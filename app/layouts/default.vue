<template>
  <div class="min-h-screen bg-stone-950 text-stone-100 flex flex-col">
    <AppHeader />
    <main class="flex-1 pt-16">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
