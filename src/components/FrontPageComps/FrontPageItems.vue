<script>
export default {
  name: "FPItems",
  props: {
    categories: {
      type: Array,
      required: true,
    },
    theColor: {
      type: Function,
      required: true,
    },
    customClass: {
      type: String,
      required: true,
    },
  },
}
</script>

<template>
    <div
        :class="customClass"
        v-for="item in categories"
        @mouseover="theColor(item)"
        @click="this.$router.push(`/${item}`)"
    >
      {{item}}
    </div>
</template>

<style scoped>

</style>