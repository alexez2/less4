<template>
  <article class="card">
    <img :src="product.image" :alt="product.title" />
    <h3>{{ product.title }}</h3>
    <p class="price">{{ product.price }} $</p>
  </article>
</template>

<script setup>
defineProps({ product: { type: Object, required: true } })
</script>

<style scoped>
.card {
  border: 1px solid #eee;
  border-radius: 10px;
  padding: 12px;
  width: 220px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.card img {
  width: 100%;
  height: 160px;
  object-fit: contain;
}
.price {
  font-weight: 600;
}
</style>
