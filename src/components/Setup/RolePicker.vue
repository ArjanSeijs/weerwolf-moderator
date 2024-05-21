<script setup lang="ts">
import RoleInput from "@/components/Setup/RoleInput.vue";
import {Ref, ref, UnwrapRef} from "vue";
import {baseRoles, characterRoles, miscRoles, fullMoonRoles, Role} from "@/roles";
import CustomRoleInput from "@/components/Setup/CustomRoleInput.vue";

let baseRolesRef = getRolesRef(baseRoles)
let characterRolesRef = getRolesRef(characterRoles)
let fullMoonRolesRef = getRolesRef(fullMoonRoles)
let miscRolesRef = getRolesRef(miscRoles)
let customRoles = getRolesRef([])

function getRolesRef(roles: Array<Role>): Ref<UnwrapRef<{ role: Role, selected: boolean }[]>> {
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

function removeRole(name) {
  let index = customRoles.value.map(value => value.role.name).indexOf(name);
  if (index > -1) {
    customRoles.value = customRoles.value.filter(value => value.role.name !== name)
  }
}
</script>

<template>
  <h1>Base game Roles</h1>
  <div v-for="{role,selected} in baseRolesRef">
    <RoleInput :role="role" :selected="selected"></RoleInput>
  </div>

  <h1>Characters in Wakefield</h1>
  <div v-for="{role,selected} in characterRolesRef">
    <RoleInput :role="role" :selected="selected"></RoleInput>
  </div>

  <h1>Full Moon</h1>
  <div v-for="{role,selected} in fullMoonRolesRef">
    <RoleInput :role="role" :selected="selected"></RoleInput>
  </div>

  <h1>Miscellaneous Roles</h1>
  <div v-for="{role,selected} in miscRolesRef">
    <RoleInput :role="role" :selected="selected"></RoleInput>
  </div>

  <div v-if="customRoles.length > 0">
    <h1>Custom Roles</h1>
    <div v-for="{role,selected} in customRoles">
      <CustomRoleInput :role="role" :selected="selected" :remove-func="() => removeRole(role.name)"></CustomRoleInput>
    </div>
  </div>
  <input type="text" placeholder="Custom Role" id="custom-role">
  <button @click="addRole()">+</button>

</template>

<style scoped>

</style>
