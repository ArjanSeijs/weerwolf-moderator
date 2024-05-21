<script setup>
import {baseRoles, characterRoles, fullMoonRoles, miscRoles, roleOrder} from "../roles.ts";
import {ref} from "vue";

let gameOptions = {
  roles: baseRoles.concat(...characterRoles).concat(...fullMoonRoles).concat(...miscRoles),
  players: ['A', 'B', 'C', 'D']
}
let firstNightRoles = gameOptions.roles.filter(role => role.firstNight).sort((a, b) => roleOrder.indexOf(a.id) - roleOrder.indexOf(b.id));
let nightRoles = gameOptions.roles.filter(role => role.night);

let night = ref(1)
let roleIndex = ref(0)

function next() {
  roleIndex.value++;
}
</script>

<template>
  <h1>Night {{ night }}</h1>
  <div>
    {{ firstNightRoles[roleIndex].icon }}<br>
    {{ firstNightRoles[roleIndex].name }}
  </div>
  <button @click="next()">-></button>
  <hr>

</template>

<style scoped>

</style>
