<script setup lang="ts">
useHead({
  title: 'About Eric — Eric Ranch',
  meta: [
    {
      name: 'description',
      content: 'Meet Eric Ranch, an information technology student with a love for thoughtful design, the outdoors, and learning new things.',
    },
  ],
})

const skills = ['HTML & CSS', 'JavaScript', 'Vue & Nuxt', 'Tailwind CSS', 'Figma']

const interests = [
  { icon: 'camera', name: 'Photography', detail: 'Finding the extraordinary in everyday moments.' },
  { icon: 'leaf', name: 'Hiking', detail: 'Fresh air, new trails, and a different perspective.' },
  { icon: 'controller', name: 'Gaming', detail: 'Gaming for fun and relaxation.' },
  { icon: 'music', name: 'Music', detail: 'Music for setting up the mood for each day.' }
]
</script>

<template>
  <div class="pb-16 pt-10 sm:pb-20 sm:pt-14">
    <header class="mb-10 max-w-2xl sm:mb-12">
      <p class="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4359cf]">About me</p>
      <h1 class="text-[44px] font-medium leading-[1.07] tracking-[-0.045em] text-[#242927] sm:text-[60px]">
        A little more<br>
        <span class="font-[Georgia,serif] font-normal italic tracking-[-0.055em] text-[#4359cf]">about me.</span>
      </h1>
      <p class="mt-5 max-w-lg text-[15px] leading-7 text-[#72756e]">
        A curious mind, a creative streak, and a love for making things that feel simple and useful. Here’s a little of my story.
      </p>
    </header>

    <div class="grid items-start gap-7 lg:grid-cols-[300px_1fr] lg:gap-12">
      <aside aria-labelledby="identity-heading" class="rounded-[22px] border border-[#e3e4dc] bg-[#fcfcf8] p-7 sm:p-8">
        <img src="/profile.jpg" alt="Illustrated avatar of Eric Ranch" class="h-24 w-24 rounded-full bg-[#e9ecdf] object-cover" width="96" height="96">
        <h2 id="identity-heading" class="mt-5 text-2xl font-medium tracking-[-0.04em] text-[#242927]">Eric Ranch</h2>
        <p class="mt-1.5 text-sm text-[#72756e]">IT student & creative thinker</p>
        <div class="my-6 h-px bg-[#e3e4dc]" />

        <h3 class="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#8b8d84]">Personal information</h3>
        <dl class="mt-5 space-y-5 text-sm">
          <div class="flex gap-3">
            <AppIcon name="pin" class="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#72756e]" aria-hidden="true" />
            <div>
              <dt class="text-[11px] text-[#8b8d84]">Based in</dt>
              <dd class="mt-1 text-[#363c35]">San Francisco, Agusan del Sur</dd>
            </div>
          </div>
          <div class="flex gap-3">
            <AppIcon name="mail" class="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#72756e]" aria-hidden="true" />
            <div class="min-w-0">
              <dt class="text-[11px] text-[#8b8d84]">Email</dt>
              <dd class="mt-1 break-words"><a href="mailto:ergause@gmail.com" class="text-[#363c35] transition-colors hover:text-[#4359cf] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4359cf]">ergause@gmail.com</a></dd>
            </div>
          </div>
          <div class="flex gap-3">
            <AppIcon name="sparkles" class="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#72756e]" aria-hidden="true" />
            <div>
              <dt class="text-[11px] text-[#8b8d84]">Languages</dt>
              <dd class="mt-1 text-[#363c35]">English, Cebuano, and Tagalog</dd>
            </div>
          </div>
        </dl>

        <p class="mt-7 border-t border-[#e3e4dc] pt-5 font-[Georgia,serif] text-[15px] italic leading-6 text-[#72756e]">“Always curious. Always learning.”</p>
      </aside>

      <div class="space-y-9 pt-1">
        <section aria-labelledby="education-heading">
  <div class="mb-5 flex items-center gap-3">
    <AppIcon
      name="book"
      class="h-5 w-5 text-[#4359cf]"
      aria-hidden="true"
    />
    <h2
      id="education-heading"
      class="text-xl font-medium tracking-[-0.025em] text-[#242927]"
    >
      Education
    </h2>
  </div>

  <div class="space-y-7 border-l-2 border-[#dce1f6] pl-5">
    <!-- College -->
    <div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-[15px] font-semibold text-[#363c35]">
          College
        </h3>
        <span class="rounded-full bg-[#eceef9] px-3 py-1 text-[11px] font-medium text-[#4359cf]">
          2024 – Present
        </span>
      </div>
      <p class="mt-2 text-sm text-[#72756e]">
        Caraga State University 
      </p>
      <p class="mt-3 text-[13px] leading-6 text-[#72756e]">
        Bachelor of Science in Information Technology.
      </p>
    </div>

    <!-- Senior High School -->
    <div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-[15px] font-semibold text-[#363c35]">
          Senior High School
        </h3>
        <span class="rounded-full bg-[#eceef9] px-3 py-1 text-[11px] font-medium text-[#4359cf]">
          2022 – 2024
        </span>
      </div>
      <p class="mt-2 text-sm text-[#72756e]">
        Agusan del Sur National High School
      </p>
      <p class="mt-3 text-[13px] leading-6 text-[#72756e]">
        Accountancy, Business, and Management Strand (ABM).
      </p>
    </div>

    <!-- Junior High School -->
    <div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-[15px] font-semibold text-[#363c35]">
          Junior High School
        </h3>
        <span class="rounded-full bg-[#eceef9] px-3 py-1 text-[11px] font-medium text-[#4359cf]">
          2018 – 2022
        </span>
      </div>
      <p class="mt-2 text-sm text-[#72756e]">
        Agusan del Sur National High School
      </p>
      <p class="mt-3 text-[13px] leading-6 text-[#72756e]">
        Science in Technology, Engineering, and Mathematics Strand (STEM).
      </p>
    </div>

    <!-- Elementary -->
    <div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-[15px] font-semibold text-[#363c35]">
          Elementary
        </h3>
        <span class="rounded-full bg-[#eceef9] px-3 py-1 text-[11px] font-medium text-[#4359cf]">
          2012 – 2018
        </span>
      </div>
      <p class="mt-2 text-sm text-[#72756e]">
        Patin-ay Central Elementary School
      </p>
      <p class="mt-3 text-[13px] leading-6 text-[#72756e]">
        Consistent honor student.
      </p>
    </div>
  </div>
</section>

        <section aria-labelledby="skills-heading" class="border-t border-[#e3e4dc] pt-7">
          <div class="mb-5 flex items-center gap-3">
            <AppIcon name="code" class="h-5 w-5 text-[#4359cf]" aria-hidden="true" />
            <h2 id="skills-heading" class="text-xl font-medium tracking-[-0.025em] text-[#242927]">Skills & tools</h2>
          </div>
          <ul aria-label="Technical skills" class="flex flex-wrap gap-2">
            <li v-for="skill in skills" :key="skill" class="rounded-lg border border-[#dedfd7] bg-[#fcfcf8] px-3.5 py-2 text-[12px] font-medium text-[#555b52]">{{ skill }}</li>
          </ul>
        </section>

        <section aria-labelledby="interests-heading" class="border-t border-[#e3e4dc] pt-7">
          <div class="mb-5 flex items-center gap-3">
            <AppIcon name="sun" class="h-5 w-5 text-[#4359cf]" aria-hidden="true" />
            <h2 id="interests-heading" class="text-xl font-medium tracking-[-0.025em] text-[#242927]">Interests & hobbies</h2>
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            <article v-for="interest in interests" :key="interest.name" class="flex gap-3.5 rounded-xl border border-[#e3e4dc] bg-[#fcfcf8] p-4">
              <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eff0e8] text-[#727e62]">
                <AppIcon :name="interest.icon" class="h-[18px] w-[18px]" aria-hidden="true" />
              </div>
              <div>
                <h3 class="text-[13px] font-semibold text-[#363c35]">{{ interest.name }}</h3>
                <p class="mt-1 text-[12px] leading-5 text-[#81847b]">{{ interest.detail }}</p>
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
