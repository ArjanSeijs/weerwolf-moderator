<script setup>
defineProps(['name'])
defineEmits(['remove'])
</script>

<template>
  <span>{{ name }} <button @click="$emit('remove',name)">X</button></span><br>
</template>

<style scoped>

</style>
