<script setup>
  defineProps(['name', 'removeFunc'])
</script>

<template>
  <span>{{name}} <span v-if="removeFunc"><button @click="removeFunc">X</button></span> </span><br>
</template>

<style scoped>

</style>
