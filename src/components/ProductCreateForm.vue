<template>
  <h2>Создание товара</h2>
  <form @submit.prevent="save">
    <label>Название <input v-model.trim="form.title" required /></label>
    <label>Цена <input type="number" min="0" v-model.number="form.price" required /></label>
    <label>Картинка (URL) <input v-model.trim="form.image" placeholder="https://…" /></label>
    <button type="submit">Создать</button>
  </form>
  <p v-if="msg">{{ msg }}</p>
</template>

<script setup>
import { reactive, ref } from 'vue'

const emit = defineEmits(['created'])
const msg = ref('')
const form = reactive({
  title: '',
  price: null,
  image: 'https://via.placeholder.com/300x300?text=New',
})

function save() {
  if (!form.title || form.price == null) return
  const product = {
    id: Math.random(),
    title: form.title,
    price: Number(form.price),
    image: form.image,
  }
  emit('created', product)
  msg.value = 'Товар добавлен локально. Перейдите на вкладку «Товары».'
  // сброс формы
  form.title = ''
  form.price = null
  form.image = 'https://via.placeholder.com/300x300?text=New'
}
</script>
