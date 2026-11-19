<template>
  <header class="site-header flex flex-wrap items-center justify-between gap-5 py-7 sm:py-8">
    <NuxtLink to="/" class="brand flex items-center gap-3" aria-label="eric ranch home">
      <img
  src="/logo.svg"
  alt="My portfolio logo"
  class="size-10 rounded-full"
/>
      <span class="text-[17px] font-semibold tracking-tight">eric ranch<span class="text-[var(--blue)]">.</span></span>
    </NuxtLink>
    <nav aria-label="Main navigation" class="nav-menu flex items-center gap-1 rounded-full p-1">
      <NuxtLink to="/" class="nav-link rounded-full px-5 py-2 text-sm" exact-active-class="is-active">Home</NuxtLink>
      <NuxtLink to="/profile" class="nav-link rounded-full px-5 py-2 text-sm" exact-active-class="is-active">Profile</NuxtLink>
    </nav>
    <span class="hidden items-center gap-2.5 text-xs text-[var(--muted)] md:flex"><span class="size-1.5 rounded-full bg-[#6b8767]" />A work in progress, just like me</span>
  </header>
</template>
