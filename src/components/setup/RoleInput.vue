<script setup lang="ts">
import {Role} from "@/roles";

const {role} = defineProps<{ role: { role: Role, selected: boolean } }>()

function select($event, role: { selected: boolean, role: Role }) {
  let checkbox = $event.target as HTMLInputElement;
  role.selected = checkbox.checked;
}
</script>

<template>
  <input type="checkbox" :name="role.role.name" :id="role.role.id" :checked="role.selected"
         @click="select($event, role)">
  <label :for="role.role.id">{{ role.role.icon }} {{ role.role.name }} </label><br>
</template>

<style scoped>

</style>
