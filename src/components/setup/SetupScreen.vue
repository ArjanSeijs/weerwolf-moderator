<script setup lang="ts">
import RolePicker from "@/components/setup/RolePicker.vue";
import PlayerSelector from "@/components/setup/PlayerSelector.vue";
import {createApp, ref} from "vue";
import GameScreen from "@/components/GameScreen.vue";

const RRolePicker = ref(null)
const RPlayerSelector = ref(null)

function startGame() {
  // console.log(RRolePicker)
  // console.log(RPlayerSelector.value.players[0])
  let gameOptions = {
    players: [...RPlayerSelector.value.players],
    selectedRoles: [...RRolePicker.value.selectedRoles()]
  };
  console.log(gameOptions);
  if (gameOptions.players.length === 0) return alert('No players!')
  if (gameOptions.selectedRoles.length === 0) return alert('No roles selected!')

  createApp(GameScreen, {gameOptions}).mount('#main')
}
</script>

<template>
  <RolePicker ref="RRolePicker"/>
  <PlayerSelector ref="RPlayerSelector"/>
  <!--  //TODO custom role order-->
  <button @click="startGame()">Start Game</button>
</template>

<style scoped>

</style>
