<script setup lang="ts">
import {Role} from "@/roles";

const {role} = defineProps<{ role: { role: Role, selected: boolean } }>()
defineEmits(['remove'])
</script>

<template>
  <div class="input-group">
    <button type="button" class="btn btn-light col-1" @click="$emit('remove',role.role.name)"><i
        class="bi bi-trash"></i></button>&nbsp;
    <label class="form-control" :for="role.role.id">{{ role.role.icon }} {{ role.role.id }}</label>
    <div class="input-group-text">
      <input class="col-1 form-check-input" type="checkbox" :name="role.role.id" :id="role.role.id"
             :checked="role.selected">
    </div>
  </div>
</template>

<style scoped>

</style>
