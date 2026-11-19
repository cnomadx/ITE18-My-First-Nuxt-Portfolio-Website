<template>
  <div class="site-shell mx-auto flex min-h-screen max-w-[1192px] flex-col px-6 sm:px-10">
    <a class="skip-link" href="#main-content">Skip to content</a>
    <SiteHeader />
    <main id="main-content" class="flex-1"><slot /></main>
    <SiteFooter />
  </div>
</template>
