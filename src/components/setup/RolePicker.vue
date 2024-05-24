<script setup lang="ts">
import RoleInput from "@/components/setup/RoleInput.vue";
import CustomRoleInput from "@/components/setup/CustomRoleInput.vue";
import {Ref, ref, UnwrapRef} from "vue";
import {baseRoles, characterRoles, fullMoonRoles, miscRoles, Role} from "@/roles";

const baseRolesRef = getRolesRef(baseRoles)
const characterRolesRef = getRolesRef(characterRoles)
const fullMoonRolesRef = getRolesRef(fullMoonRoles)
const miscRolesRef = getRolesRef(miscRoles)
const customRoles = getRolesRef([])


type roleSelection = { role: Role, selected: boolean };

function getRolesRef(roles: Array<Role>): Ref<UnwrapRef<roleSelection[]>> {
  let value = roles
      .map(role => ({role: role, selected: false}))
      .sort((a, b) => a.role.name.localeCompare(b.role.name));
  return ref(value)
}

function addRole() {
  let roleElm = document.getElementById("custom-role") as HTMLInputElement
  let name = roleElm.value;
  if (name.length <= 0) return
  if (customRoles.value.every(value => value.role.name != name)) {
    let id = name.toLowerCase().replace(" ", "_");
    customRoles.value.push({role: {icon: "🎨", name: name, firstNight: true, night: true, id: id}, selected: true})
    roleElm.value = ""
  }
}

function removeRole(name: string) {
  let index = customRoles.value.map(value => value.role.name).indexOf(name);
  if (index > -1) {
    customRoles.value = customRoles.value.filter(value => value.role.name !== name)
  }
}

function selectedRoles(): Array<Role> {
  let newVar = [...baseRolesRef.value, ...characterRolesRef.value, ...fullMoonRolesRef.value, ...miscRolesRef.value, ...customRoles.value];
  return newVar
      .map(role => ({...role}))
      .map(role => ({role: {...role.role}, selected: role.selected}))
      .filter(role => role.selected)
      .map(role => role.role)
}

defineExpose({selectedRoles})
</script>

<template>
  <h1>Base game Roles</h1>
  <div v-for="role in baseRolesRef">
    <RoleInput :role="role"></RoleInput>
  </div>

  <h1>Characters in Wakefield</h1>
  <div v-for="role in characterRolesRef">
    <RoleInput :role="role"></RoleInput>
  </div>

  <h1>Full Moon</h1>
  <div v-for="role in fullMoonRolesRef">
    <RoleInput :role="role"></RoleInput>
  </div>

  <h1>Miscellaneous Roles</h1>
  <div v-for="role in miscRolesRef">
    <RoleInput :role="role"></RoleInput>
  </div>

  <div v-if="customRoles.length > 0">
    <h1>Custom Roles</h1>
    <div v-for="role in customRoles">
      <CustomRoleInput :role="role" @remove="removeRole"></CustomRoleInput>
    </div>
  </div>
  <input type="text" placeholder="Custom Role" id="custom-role">
  <button @click="addRole()">+</button>

</template>

<style scoped>

</style>
