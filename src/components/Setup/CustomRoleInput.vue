<script setup>
  defineProps(['role', 'removeFunc', 'selected'])
</script>

<template>
  <input type="checkbox" :name="role.name" :id="role.id" :checked="selected">
  <label :for="role.id">{{ role.icon}} {{role.name}} <span v-if="removeFunc"><button @click="removeFunc">X</button></span> </label><br>
</template>

<style scoped>

</style>
