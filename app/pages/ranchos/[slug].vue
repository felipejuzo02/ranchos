<script setup lang="ts">
import { ranchos } from '~/data/ranchos'

const route = useRoute()

const rancho = computed(() => ranchos.find(item => item.id === route.params.slug))

if (!rancho.value) {
  throw createError({ statusCode: 404, statusMessage: 'Rancho não encontrado', fatal: true })
}

const galleryImages = computed(() => rancho.value ? [rancho.value.coverImage, ...rancho.value.images] : [])

useSeoMeta({
  title: () => rancho.value?.name,
  description: () => rancho.value?.description
})
</script>

<template>
  <div v-if="rancho">
    <UCarousel
      :items="galleryImages"
      arrows
      dots
      loop
      class="w-full"
    >
      <template #default="{ item }">
        <img
          :src="item"
          :alt="rancho.name"
          class="w-full h-72 sm:h-112 object-cover bg-elevated"
        >
      </template>
    </UCarousel>

    <UContainer class="py-8 sm:py-12">
      <div class="max-w-2xl">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-1 text-sm text-muted hover:text-highlighted transition-colors mb-6"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="size-4"
          />
          Voltar para a lista
        </NuxtLink>

        <h1 class="text-2xl sm:text-3xl font-semibold text-highlighted">
          {{ rancho.name }}
        </h1>
        <p class="text-muted mt-1 flex items-center gap-1">
          <UIcon
            name="i-lucide-map-pin"
            class="size-4"
          />
          {{ rancho.location }}
        </p>

        <div class="flex flex-wrap gap-3 mt-5">
          <UBadge
            color="primary"
            variant="subtle"
            size="lg"
          >
            {{ formatPrice(rancho.totalPrice) }} (pacote)
          </UBadge>
          <UBadge
            color="neutral"
            variant="subtle"
            size="lg"
          >
            Até {{ rancho.capacity }} pessoas
          </UBadge>
        </div>

        <p class="text-toned mt-6 leading-relaxed">
          {{ rancho.description }}
        </p>

        <div
          v-if="rancho.amenities.length"
          class="mt-6"
        >
          <h2 class="text-sm font-medium text-highlighted mb-2">
            Informações adicionais
          </h2>
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="amenity in rancho.amenities"
              :key="amenity"
            >
              <UBadge
                color="neutral"
                variant="soft"
              >
                {{ amenity }}
              </UBadge>
            </li>
          </ul>
        </div>
      </div>
    </UContainer>
  </div>
</template>
