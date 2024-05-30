<script setup lang="ts">
import {Role} from "@/roles";

const {role} = defineProps<{ role: { role: Role, selected: boolean } }>()
defineEmits(['remove'])
</script>

<template>
  <input type="checkbox" :name="role.role.id" :id="role.role.id" :checked="role.selected">
  <label :for="role.role.id">{{ role.role.icon }} {{ role.role.id }}
    <button @click="$emit('remove',role.role.name)">X</button>
  </label><br>
</template>

<style scoped>

</style>
