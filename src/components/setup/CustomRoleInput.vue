<script setup>
defineProps(['role', 'selected'])
</script>

<template>
  <input type="checkbox" :name="role.role.id" :id="role.role.id" :checked="role.selected">
  <label :for="role.role.id">{{ role.role.icon }} {{ role.role.name }}
    <button @click="$emit('remove',role.role.name)">X</button>
  </label><br>
</template>

<style scoped>

</style>
