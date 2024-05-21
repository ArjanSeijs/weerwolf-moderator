<script setup>

import PlayerInput from "@/components/Setup/PlayerInput.vue";
import {ref} from "vue";

let players = ref([])

function addPlayer() {
  let personElm = document.getElementById("player-name")
  if (personElm.value.length <= 0) return
  if (players.value.every(value => value.name !== personElm.value)) {
    players.value.push({name: personElm.value})
    personElm.value = ""
  }
}

function removePlayer(name) {
  let index = players.value.map(person => person.name).indexOf(name);
  if (index > -1) {
    players.value = players.value.filter(value => value.name !== name)
  }
}
</script>

<template>
  <h1>Players</h1>
  <div v-for="{name} in players">
    <PlayerInput :name="name" :remove-func="() => removePlayer(name)"></PlayerInput>
  </div>
  <input type="text" placeholder="Name" id="player-name">
  <button @click="addPlayer()">+</button>
</template>

<style scoped>

</style>
