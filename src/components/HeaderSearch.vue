<template>
  <header class="header">
    <h1>Магазин</h1>
    <form class="search" @submit.prevent="apply">
      <input v-model="local.title" placeholder="Поиск по названию" />
      <input v-model.number="local.priceMin" type="number" min="0" placeholder="Цена от" />
      <input v-model.number="local.priceMax" type="number" min="0" placeholder="Цена до" />
      <button type="submit">Найти</button>
    </form>

    <div class="tabs">
      <button :class="{ active: view === 'list' }" @click="$emit('change-view', 'list')">
        Товары
      </button>
      <button :class="{ active: view === 'create' }" @click="$emit('change-view', 'create')">
        Создать товар
      </button>
      <button :class="{ active: view === 'order' }" @click="$emit('change-view', 'order')">
        Оформить заказ
      </button>
    </div>
  </header>
</template>

<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  filters: { type: Object, default: () => ({ title: '', priceMin: null, priceMax: null }) },
  view: { type: String, default: 'list' },
})
const emit = defineEmits(['update:filters', 'change-view'])

const local = reactive({ ...props.filters })
watch(
  () => props.filters,
  (v) => Object.assign(local, v),
  { deep: true },
)

function apply() {
  emit('update:filters', { ...local })
}
</script>

<style scoped>
.header {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 8px 0;
}
.search {
  display: flex;
  gap: 8px;
  align-items: center;
}
.tabs {
  display: flex;
  gap: 8px;
}
.tabs button.active {
  font-weight: 700;
  text-decoration: underline;
}
</style>
