<template>
  <footer class="mt-16 flex flex-col gap-4 border-t border-[var(--line)] py-7 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
    <p>© {{ new Date().getFullYear() }} Eric Ranch <span class="mx-2 opacity-40">/</span> Made with curiosity.</p>
    <div class="flex items-center gap-5"><span>Built with Nuxt + Tailwind <span class="ml-1 text-[var(--blue)]">↗</span></span></div>
  </footer>
</template>
