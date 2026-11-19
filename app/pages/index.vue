<script setup lang="ts">
useHead({ title: 'Eric Ranch — Home' })
const notes = [
  { number: '01', icon: 'book', label: 'THE STUDENT', title: 'Learning by doing.', text: 'Studying information technology and turning new ideas into little things for the web.' },
  { number: '02', icon: 'sparkles', label: 'THE CREATIVE', title: 'Finding the details.', text: 'Drawn to thoughtful design, good photography, and the beauty in everyday moments.' },
  { number: '03', icon: 'leaf', label: 'THE HUMAN', title: 'Making room for life.', text: 'Usually with a book, out on a trail, or searching for my next favorite coffee spot.' }
]
</script>

<template>
  <section class="grid items-center gap-12 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.18fr_1fr] lg:gap-16 lg:pb-16 lg:pt-14" aria-labelledby="home-heading">
    <div>
      <p class="eyebrow mb-6 flex items-center gap-2.5 text-[var(--muted)]"><span class="h-px w-7 bg-[var(--blue)]" />Welcome to my little corner</p>
      <h1 id="home-heading" class="text-[clamp(44px,5.1vw,68px)] font-medium leading-[1.08] tracking-[-0.055em]">Hi, I’m Eric!<br />Always curious.<br /><span class="serif-accent text-[var(--blue)] tracking-[-0.05em]">Always creating.</span></h1>
      <p class="mt-6 max-w-[420px] text-[15px] leading-[1.9] text-[var(--muted)]">An IT student, aspiring web developer, and collector of small inspirations. I’m learning to build meaningful things, one idea at a time.</p>
      <div class="mt-8 flex flex-wrap items-center gap-6">
        <NuxtLink to="/profile" class="primary-link inline-flex items-center gap-6 rounded-full px-6 py-3.5 text-[13px] font-medium">Get to know me <AppIcon name="arrow-up-right" :size="18" /></NuxtLink>
        <span class="flex items-center gap-2 text-xs text-[var(--muted)]"><AppIcon name="pin" :size="15" />Agusan del Sur, San Francisco</span>
      </div>
    </div>

    <div class="relative mx-auto w-full max-w-[430px] pb-4 lg:ml-auto lg:mr-0">
      <div class="portrait-frame overflow-hidden rounded-[170px_170px_26px_26px]">
        <div class="absolute right-8 top-9 z-10 text-[#768265]" aria-hidden="true"><AppIcon name="sun" :size="36" /></div>
        <img src="/profile.jpg"  class="block aspect-[1/1.05] w-full object-cover" width="440" height="462" fetchpriority="high" />
      </div>
      <div class="absolute -left-4 bottom-10 flex rotate-[-5deg] items-center gap-3 rounded-xl border border-[#deded1] bg-[#fffefa] px-5 py-3 shadow-[0_5px_15px_#282c2908] sm:-left-6">
        <span class="grid size-9 place-items-center rounded-full bg-[#eee9db] text-[#8b7c55]"><AppIcon name="coffee" :size="19" /></span>
        <div><p class="text-[12px] font-medium">Fueled by curiosity</p><p class="mt-0.5 text-[10px] text-[var(--muted)]">and a good cup of coffee.</p></div>
      </div>
      <span class="absolute -right-3 top-[-12px] rotate-[10deg] rounded-full border border-[#dbddcf] bg-[#eff0e5] px-4 py-2 text-[11px] text-[#68715b] sm:right-[-8px]">Still learning. Always.</span>
      <p class="mt-4 text-right text-[10px] tracking-[.13em] text-[#8b8e83]">ERIK RANCH / A WORK IN PROGRESS</p>
    </div>
  </section>

  <section class="border-t border-[var(--line)] pt-7" aria-labelledby="intro-heading">
    <div class="mb-7 flex items-center justify-between gap-4">
      <h2 id="intro-heading" class="eyebrow text-[var(--muted)]">A few things that make me, me</h2>
      <span class="hidden text-xs text-[#909386] sm:block">A small introduction, before the whole story.</span>
    </div>
    <div class="grid gap-4 md:grid-cols-3">
      <article v-for="note in notes" :key="note.number" class="soft-card rounded-[18px] p-6">
        <div class="mb-5 flex items-center justify-between"><span class="grid size-9 place-items-center rounded-xl bg-[#f1f1ea] text-[#707863]"><AppIcon :name="note.icon" :size="19" /></span><span class="text-[11px] text-[#a0a398]">{{ note.number }}</span></div>
        <p class="text-[9px] font-medium tracking-[.13em] text-[var(--muted)]">{{ note.label }}</p>
        <h3 class="mt-2 text-[20px] font-medium tracking-tight">{{ note.title }}</h3>
        <p class="mt-2 text-[12px] leading-[1.8] text-[var(--muted)]">{{ note.text }}</p>
      </article>
    </div>
    <div class="mt-7 flex flex-wrap items-center justify-between gap-4 text-[12px]"><p class="text-[var(--muted)]">A little code. A little creativity. A lot of possibility.</p><NuxtLink to="/profile" class="flex items-center gap-2 font-medium text-[var(--blue)]">Explore my profile <AppIcon name="arrow-right" :size="17" /></NuxtLink></div>
  </section>
</template>
