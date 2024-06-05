<script setup lang="ts">
import RoleInput from "@/components/setup/RoleInput.vue";
import CustomRoleInput from "@/components/setup/CustomRoleInput.vue";
import {Ref, ref, UnwrapRef} from "vue";
import {baseRoles, characterRoles, fullMoonRoles, miscRoles, Role} from "@/roles";
import draggable from "vuedraggable/dist/vuedraggable.common";
import {getIcon, getRoleFromId, roleOrder} from "@/roleUtil";

const baseRolesRef = getRolesRef(baseRoles)
const characterRolesRef = getRolesRef(characterRoles)
const fullMoonRolesRef = getRolesRef(fullMoonRoles)
const miscRolesRef = getRolesRef(miscRoles)
const customRoles = getRolesRef([])

const customRoleInput = ref<string>("")
let order = ref<{ id: string }[]>(roleOrder.map(r => ({id: r})))
let drag = ref<boolean>(false)
let showOrdering = ref<boolean>(false)

type roleSelection = { role: Role, selected: boolean };

function getRolesRef(roles: Array<Role>): Ref<UnwrapRef<roleSelection[]>> {
  let saved = localStorage.getItem("roles") ? JSON.parse(localStorage.getItem("roles")) : []
  let value = roles
      .map(role => ({role: role, selected: saved.indexOf(role.id) > -1}))
      .sort((a, b) => a.role.name.localeCompare(b.role.name));
  return ref<roleSelection[]>(value)
}

function addRole() {
  let name = customRoleInput.value
  let id = name.toLowerCase().replace(" ", "_");
  customRoles.value.push({role: {icon: "🎨", name: name, firstNight: true, night: true, id: id}, selected: true})
  customRoleInput.value = ""
  order.value.push({id})
}

function removeRole(name: string) {
  let index = customRoles.value.map(value => value.role.name).indexOf(name);
  if (index > -1) {
    customRoles.value = customRoles.value.filter(value => value.role.name !== name)
  }
  let index2 = order.value.findIndex(id => id === name);
  if (index2 > -1) order.value.splice(index2, 1)
}

function saveSelection() {
  localStorage.setItem("roles", JSON.stringify(selectedRoles().map(r => r.id)))
}

function selectedRoles(): Role[] {
  let compareFn = (a: Role, b: Role) => order.value.map(x => x.id).indexOf(a.id) - order.value.map(x => x.id).indexOf(b.id);
  return [...baseRolesRef.value, ...characterRolesRef.value, ...fullMoonRolesRef.value, ...miscRolesRef.value, ...customRoles.value]
      .map(role => ({...role}))
      .map(role => ({role: {...role.role}, selected: role.selected}) as { role: Role, selected: boolean })
      .filter(role => role.selected)
      .map(role => role.role)
      .sort(compareFn)
}

defineExpose({selectedRoles})
</script>

<template>
  <h1>Base game Roles</h1>
  <div class="d-flex flex-wrap">
    <div v-for="role in baseRolesRef" class="border col-12 col-sm-6 col-lg-4">
      <RoleInput :role="role" @clicked="saveSelection()"></RoleInput>
    </div>
  </div>

  <h1>Characters in Wakefield</h1>
  <div class="d-flex flex-wrap">
    <div v-for="role in characterRolesRef" class="border col-12 col-sm-6 col-lg-4">
      <RoleInput :role="role" @clicked="saveSelection()"></RoleInput>
    </div>
  </div>

  <h1>Full Moon</h1>
  <div class="d-flex flex-wrap">
    <div v-for="role in fullMoonRolesRef" class="border col-12 col-sm-6 col-lg-4">
      <RoleInput :role="role" @clicked="saveSelection()"></RoleInput>
    </div>
  </div>

  <h1>Miscellaneous Roles</h1>
  <div class="d-flex flex-wrap">
    <div v-for="role in miscRolesRef" class="border col-12 col-sm-6 col-lg-4">
      <RoleInput :role="role" @clicked="saveSelection()"></RoleInput>
    </div>
  </div>


  <h1>Custom Roles</h1>
  <div class="d-flex flex-wrap">
    <div v-for="role in customRoles" class="border col-12 col-sm-6 col-lg-4">
      <CustomRoleInput :role="role" @remove="removeRole"></CustomRoleInput>
    </div>
    <div class="border col-12 col-sm-6 col-lg-4">
      <div class="input-group w-100">
        <input type="text" placeholder="Custom Role" v-model="customRoleInput" class="form-control">
        <button class="float-end btn btn-primary" @click="addRole()"><i class="bi bi-plus"></i></button>
      </div>
    </div>
  </div>

  <h1>Order <button class="btn btn-light" @click="showOrdering=!showOrdering"><i class="bi bi-arrow-bar-down"></i></button> </h1>
  <div v-show="showOrdering">
  <draggable
      :list="order"
      :disabled="false"
      item-key="id"
      class="list-group"
      ghost-class="ghost"
      @start="drag = true"
      @end="drag = false"
  >
    <template #item="{ element }">
      <div class="list-group-item" :class="{ 'not-draggable': false }">
        {{ getIcon(element.id) !== "" ? getIcon(element.id) : "🎨" }} {{ getRoleFromId(element.id)?.name ?? element.id }}
      </div>
    </template>
  </draggable>
  </div>
</template>

<style scoped>
.ghost {
  opacity: 0.5;
  background: #c8ebfb;
}
</style>
