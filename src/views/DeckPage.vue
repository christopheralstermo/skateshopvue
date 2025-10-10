<script lang="ts">

export default {
  data(){
    return {
      etTall: 1
    };
  },
  
  methods: {
    plussPåTaillet(){
      this.etTall++;
    },
  },
  computed: {},
}

</script>

<template>
  <button @click="plussPåTaillet">pluss</button>
  {{ etTall }}
</template>

<style scoped>

</style>