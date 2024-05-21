<script setup>
import {baseRoles, characterRoles, fullMoonRoles, miscRoles, roleOrder} from "../roles.ts";
import {ref} from "vue";

let gameOptions = {
  roles: baseRoles.concat(...characterRoles).concat(...fullMoonRoles).concat(...miscRoles),
  players: ['A', 'B', 'C', 'D']
}
let firstNightRoles = gameOptions.roles.filter(role => role.firstNight).sort((a, b) => roleOrder.indexOf(a.id) - roleOrder.indexOf(b.id));
let nightRoles = gameOptions.roles.filter(role => role.night).sort((a, b) => roleOrder.indexOf(a.id) - roleOrder.indexOf(b.id));;

let night = ref(1)
let roleIndex = ref(0)

function next() {
  roleIndex.value++;
}

function prev() {
  roleIndex.value--;
}
</script>

<template>
  <h1>Night {{ night }}</h1>
  <div>
    <div class="icon center">{{ firstNightRoles[roleIndex].icon }}</div><br>
    <div class="text center"> {{ firstNightRoles[roleIndex].name }}</div>
  </div>
  <button @click="prev()"><-</button>
  <button @click="next()">-></button>
  <hr>

</template>

<style scoped>
.icon {
  font-size: 30vw;
}

.text {
  font-size: 5vw;
  height: 15vw;
}
.center {
  text-align: center;
  margin: auto;
  width: 50%;
}
</style>
