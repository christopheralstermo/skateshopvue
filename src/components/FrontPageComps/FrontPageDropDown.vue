<script>
export default {
  name: "FPDropDown",
  props: {
    modelValue: {
      type: String,
      required: true,
    }
  },
  emits: ['update:modelValue'],
}
</script>

<template>
  <select 
      class="theDropDown" 
      :value="modelValue" 
      @change="$emit('update:modelValue', $event.target.value)"
  >
    <option value="female">Dame</option>
    <option value="male">Herre</option>
  </select>
</template>

<style scoped>
</style>