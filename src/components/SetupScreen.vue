<script setup lang="ts">
import RolePicker from "@/components/setup/RolePicker.vue";
import PlayerSelector from "@/components/setup/PlayerSelector.vue";
import {createApp, ref} from "vue";
import GameScreen from "@/components/GameScreen.vue";
import {Game} from "@/game";

const RRolePicker = ref(null)
const RPlayerSelector = ref(null)

function startGame() {
  let gameOptions = {
    players: [...RPlayerSelector.value.players],
    selectedRoles: [...RRolePicker.value.selectedRoles()]
  };

  if (gameOptions.players.length === 0) return alert('No players!')
  if (gameOptions.selectedRoles.length === 0) return alert('No roles selected!')
  const game = new Game(gameOptions)
  createApp(GameScreen, {game1: game}).mount('#main')
}

function loadGame() {
  let json = JSON.parse(localStorage.getItem('game'));
  const game = Game.fromJSON(json)
  createApp(GameScreen, {game1: game}).mount('#main')
}
</script>

<template>
  <RolePicker ref="RRolePicker"/>
  <PlayerSelector ref="RPlayerSelector"/>
  <!--  //TODO custom role order-->
  <div class="p-3 d-flex flex-wrap justify-content-center">
    <button type="button" class="btn btn-primary" @click="startGame()">Start Game</button>&nbsp;
    <button type="button" class="btn btn-primary" @click="loadGame()">Load Game</button>
  </div>
</template>

<style scoped>

</style>
