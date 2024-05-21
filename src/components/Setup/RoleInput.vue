<script setup>
  defineProps(['role', 'selected'])
</script>

<template>
  <input type="checkbox" :name="role.name" :id="role.id" :checked="selected">
  <label :for="role.id">{{ role.icon}} {{role.name}} </label><br>
</template>

<style scoped>

</style>
