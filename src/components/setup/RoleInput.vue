<script setup lang="ts">
import {Role} from "@/roles";

const {role} = defineProps<{ role: { role: Role, selected: boolean } }>()

function select($event, role: { selected: boolean, role: Role }) {
  let checkbox = $event.target as HTMLInputElement;
  role.selected = checkbox.checked;
}

defineEmits(['clicked'])
</script>

<template>
  <div class="input-group">
    <label class="form-control" :for="role.role.id">{{ role.role.icon }} {{ role.role.name }} </label>
    <div class="input-group-text">
      <input class="form-check-input" type="checkbox" :name="role.role.name" :id="role.role.id"
             :checked="role.selected"
             @click="select($event, role);$emit('clicked');">
    </div>
  </div>
</template>

<style scoped>

</style>
