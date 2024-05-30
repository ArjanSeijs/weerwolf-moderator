<script setup lang="ts">
import PlayerInput from "@/components/setup/PlayerInput.vue";
import {Ref, UnwrapRef, ref,} from "vue";

let parse = JSON.parse(localStorage.getItem('players'));
let players: Ref<UnwrapRef<string[]>> = ref(parse ?? [])

function addPlayer() {
  let personElm = document.getElementById("player-name") as HTMLInputElement
  let name = personElm.value.trim();
  if (name.length <= 0) return
  if (name === "debug") {
    for (let i = 0; i < 26; i++) players.value.push(`Player ${i}`)
  }
  if (players.value.every(value => value !== name)) {
    players.value.push(name)
    personElm.value = ""
  }
  localStorage.setItem('players', JSON.stringify(players.value))
}

function removePlayer(name: string) {
  let index = players.value.indexOf(name);
  if (index > -1) {
    players.value.splice(index, 1)
  }
  localStorage.setItem('players', JSON.stringify(players.value))
}

defineExpose({players})
</script>

<template>
  <h1>Players</h1>
  <div class="d-flex flex-wrap">
    <div v-for="name in players" class="col-12 col-sm-6 col-lg-4">
      <PlayerInput :name="name" @remove="removePlayer"></PlayerInput>
    </div>
  </div>
  <div class="input-group">
    <input type="text" placeholder="Name" id="player-name" class="form-control">
    <button type="button" class="btn btn-light" @click="addPlayer">+</button>
  </div>
</template>

<style scoped>

</style>
