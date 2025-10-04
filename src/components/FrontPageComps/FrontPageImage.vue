<script>
export default {
  props: {
    modelValue: {
      type: String,
      required: true,
    },
    image1: {
      type: String,
      required: true,
    },
    image2: {
      type: String,
      required: true,
    }
  },
  
  data() {}
}

</script>

<template>
  <img v-if="modelValue === 'male'" :src="image1" alt="Male Skater">
  <img v-else-if="modelValue === 'female'" :src="image2" alt="Female Skater">
</template>
<style scoped>

</style>