<template>
  <section>
    <p v-if="loading">Загрузка…</p>
    <p v-else-if="!filtered.length">Ничего не найдено</p>
    <div v-else class="grid">
      <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { fetchProducts } from '@/services/api'
import ProductCard from './ProductCard.vue'

const props = defineProps({
  filters: { type: Object, default: () => ({ title: '', priceMin: null, priceMax: null }) },
  appended: { type: Array, default: () => [] }, // локально созданные товары
})

const loading = ref(false)
const items = ref([])

onMounted(async () => {
  loading.value = true
  try {
    const { data } = await fetchProducts()
    items.value = data
  } finally {
    loading.value = false
  }
})

const filtered = computed(() => {
  const title = (props.filters.title || '').toLowerCase()
  const min = props.filters.priceMin ?? -Infinity
  const max = props.filters.priceMax ?? Infinity
  const all = [...props.appended, ...items.value]
  return all.filter((p) => {
    const okTitle = !title || p.title.toLowerCase().includes(title)
    const okPrice = p.price >= min && p.price <= max
    return okTitle && okPrice
  })
})
</script>

<style scoped>
.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
