<script setup>
defineProps(['name'])
defineEmits(['remove'])
</script>

<template>
  <span><button type="button" class="btn btn-light" @click="$emit('remove',name)"><i class="bi bi-trash"></i></button>&nbsp; {{ name }} </span><br>
</template>

<style scoped>

</style>
