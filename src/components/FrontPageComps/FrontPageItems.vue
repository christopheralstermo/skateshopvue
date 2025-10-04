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
  },
}
</script>

<template>
  <div id="theItems"
       v-for="item in categories"
       @mouseover="theColor(item)"
       @click="navigate()"
  >
    {{item}}
  </div>
</template>

<style scoped>
#theItems{
  font-size: 80px;
  padding: 30px;
}
</style>