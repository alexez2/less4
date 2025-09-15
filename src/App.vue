<template>
  <HeaderSearch
    :filters="filters"
    :view="view"
    @update:filters="filters = $event"
    @change-view="view = $event"
  />

  <section v-if="view === 'list'">
    <ProductList :filters="filters" :appended="localProducts" />
  </section>

  <section v-else-if="view === 'create'">
    <ProductCreateForm @created="onProductCreated" />
  </section>

  <section v-else-if="view === 'order'">
    <OrderForm @success="goHome" />
  </section>

  <p v-if="toast" class="toast">{{ toast }}</p>
</template>

<script setup>
import { ref } from 'vue'
import HeaderSearch from '@/components/HeaderSearch.vue'
import ProductList from '@/components/ProductList.vue'
import ProductCreateForm from '@/components/ProductCreateForm.vue'
import OrderForm from '@/components/OrderForm.vue'

const view = ref('list') // list | create | order
const filters = ref({ title: '', priceMin: null, priceMax: null })
const localProducts = ref([]) // сюда кладём созданные локально товары
const toast = ref('')

function onProductCreated(product) {
  localProducts.value.unshift(product)
  toast.value = 'Товар добавлен'
  view.value = 'list'
  setTimeout(() => (toast.value = ''), 2000)
}

function goHome() {
  view.value = 'list'
  toast.value = 'Заказ оформлен'
  setTimeout(() => (toast.value = ''), 2000)
}
</script>

<style scoped>
.toast {
  position: fixed;
  right: 16px;
  bottom: 16px;
  background: #222;
  color: #fff;
  padding: 10px 14px;
  border-radius: 10px;
}
</style>
