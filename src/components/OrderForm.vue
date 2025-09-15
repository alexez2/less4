<template>
  <h2>Оформление заказа</h2>

  <form @submit.prevent="onSubmit">
    <fieldset>
      <legend>Пользователь</legend>
      <label
        >ФИО
        <Field name="fio" />
        <ErrorMessage name="fio" class="err" />
      </label>
      <label
        >Email
        <Field name="email" type="email" />
        <ErrorMessage name="email" class="err" />
      </label>
      <label
        >Дата рождения
        <Field name="birthdate" type="date" />
        <ErrorMessage name="birthdate" class="err" />
      </label>
    </fieldset>

    <fieldset>
      <legend>Адрес</legend>
      <label
        >Город
        <Field name="city" />
        <ErrorMessage name="city" class="err" />
      </label>
      <label
        >Улица
        <Field name="street" />
        <ErrorMessage name="street" class="err" />
      </label>
      <label
        >Дом
        <Field name="house" />
        <ErrorMessage name="house" class="err" />
      </label>
      <label
        >Страна
        <Field as="select" name="country">
          <option value="">Выберите страну</option>
          <option value="ru">Россия</option>
          <option value="kz">Казахстан</option>
          <option value="by">Беларусь</option>
        </Field>
        <ErrorMessage name="country" class="err" />
      </label>
      <label>
        <Field name="needAddress" type="checkbox" />
        Ввести адрес
      </label>
    </fieldset>

    <fieldset>
      <legend>Оплата (демо)</legend>
      <label
        >Номер карты
        <Field name="card" />
        <ErrorMessage name="card" class="err" />
      </label>
      <label
        >Срок (MM/YY)
        <Field name="exp" placeholder="12/34" />
        <ErrorMessage name="exp" class="err" />
      </label>
      <label
        >CVC
        <Field name="cvc" />
        <ErrorMessage name="cvc" class="err" />
      </label>
    </fieldset>

    <label>
      <Field name="agree" type="checkbox" />
      Согласен с правилами
      <ErrorMessage name="agree" class="err" />
    </label>

    <button type="submit" :disabled="submitting">
      {{ submitting ? 'Отправка…' : 'Оформить заказ' }}
    </button>
  </form>

  <p v-if="msg">{{ msg }}</p>
</template>

<script setup>
import { ref } from 'vue'
import { useForm, Field, ErrorMessage } from 'vee-validate'
import * as yup from 'yup'
import { sendOrder } from '@/services/api'

const submitting = ref(false)
const msg = ref('')

const schema = yup.object({
  fio: yup.string().min(3).required(),
  email: yup.string().email().required(),
  birthdate: yup.date().max(new Date(), 'Дата в будущем недопустима').required(),
  city: yup.string().required(),
  street: yup.string().required(),
  house: yup.string().required(),
  country: yup.string().required(),
  needAddress: yup.boolean(),
  card: yup
    .string()
    .required()
    .matches(/^\d{12,19}$/, '12–19 цифр'),
  exp: yup
    .string()
    .required()
    .matches(/^\d{2}\/\d{2}$/, 'MM/YY'),
  cvc: yup
    .string()
    .required()
    .matches(/^\d{3,4}$/, '3–4 цифры'),
  agree: yup.boolean().oneOf([true], 'Нужно согласие'),
})

const { handleSubmit } = useForm({
  validationSchema: schema,
  initialValues: {
    fio: '',
    email: '',
    birthdate: '',
    city: '',
    street: '',
    house: '',
    country: '',
    needAddress: true,
    card: '',
    exp: '',
    cvc: '',
    agree: false,
  },
})

const onSubmit = handleSubmit(async (values) => {
  submitting.value = true
  msg.value = ''
  try {
    await sendOrder(values) // отправляем на echo-сервер
    msg.value = 'Заказ оформлен! Возврат на главную…'
    // так как без роутинга — просим родителя переключить экран через событие
    emit('success') // сообщаем родителю
  } catch (e) {
    console.error(e)
    msg.value = 'Ошибка отправки заказа'
  } finally {
    submitting.value = false
  }
})

const emit = defineEmits(['success'])
</script>

<style scoped>
form {
  display: grid;
  gap: 12px;
  max-width: 540px;
}
fieldset {
  border: 1px solid #eee;
  padding: 10px;
  border-radius: 8px;
}
label {
  display: grid;
  gap: 6px;
}
.err {
  color: #c33;
  font-size: 12px;
}
</style>
