<script setup lang="ts">
import { ranchos } from '~/data/ranchos'
</script>

<template>
  <UContainer class="py-10 sm:py-16">
    <div class="mb-8 sm:mb-12">
      <h1 class="text-2xl sm:text-3xl font-semibold text-highlighted">
        Ranchos disponíveis: 30/10 até 02/11
      </h1>
      <p class="text-muted mt-1">
        To trazendo tudo na mamata pra vocês, então só votem e marcha.
      </p>
    </div>

    <ul class="border-y border-default divide-y divide-default">
      <li
        v-for="rancho in ranchos"
        :key="rancho.id"
      >
        <NuxtLink
          :to="`/ranchos/${rancho.id}`"
          class="group flex items-center justify-between gap-4 py-5 px-3 -mx-3 rounded-lg hover:bg-elevated/50 transition-colors"
        >
          <div class="min-w-0">
            <p class="font-medium text-highlighted truncate">
              {{ rancho.name }}
            </p>
            <p class="text-sm text-muted mt-1">
              {{ formatPrice(rancho.totalPrice) }} (pacote) · Até {{ rancho.capacity }} pessoas
            </p>
            <p class="text-sm text-dimmed mt-0.5">
              {{ rancho.location }}
            </p>
          </div>

          <UIcon
            name="i-lucide-chevron-right"
            class="size-5 text-muted shrink-0 transition-transform group-hover:translate-x-0.5"
          />
        </NuxtLink>
      </li>
    </ul>
  </UContainer>
</template>
