<script setup>
defineProps(['role', 'removeFunc', 'selected'])
</script>

<template>
  <input type="checkbox" :name="role.name" :id="role.id" :checked="selected">
  <label :for="role.id">{{ role.icon }} {{ role.name }}
    <button @click="$emit('remove',name)">X</button>
  </label><br>
</template>

<style scoped>

</style>
