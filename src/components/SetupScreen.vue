<script setup lang="ts">
import RolePicker from "@/components/setup/RolePicker.vue";
import PlayerSelector from "@/components/setup/PlayerSelector.vue";
import {createApp, ref} from "vue";
import GameScreen from "@/components/GameScreen.vue";
import {Game, Player} from "@/game";
import {Role} from "@/roles";
import {roleOrder} from "@/roleUtil";
import {i18n} from "@/i18n";

const RRolePicker = ref<{ selectedRoles: () => Role[] }>(null)
const RPlayerSelector = ref<{ players: Player[] }>(null)

function startGame() {
  let compareFn = (a: Role, b: Role) => roleOrder.indexOf(a.id) - roleOrder.indexOf(b.id);
  let gameOptions = {
    players: [...RPlayerSelector.value.players],
    selectedRoles: [...RRolePicker.value.selectedRoles()].sort(compareFn)
  };

  if (gameOptions.players.length === 0) return alert('No players!')
  if (gameOptions.selectedRoles.length === 0) return alert('No roles selected!')
  const game = new Game(gameOptions)
  const app = createApp(GameScreen, {game1: game})
  app.use(i18n)
  app.mount('#main')
}

function loadGame() {
  let json = JSON.parse(localStorage.getItem('game'));
  if (json === null) {
    alert("No game loaded")
    return
  }
  try {
    const game = Game.fromJSON(json)
    const app = createApp(GameScreen, {game1: game})
    app.use(i18n)
    app.mount('#main')
  } catch (e) {
    console.error(e)
    alert("Something went wrong with loading")
  }
}
</script>

<template>
  <div class="p-3">
    <RolePicker ref="RRolePicker"/>
    <PlayerSelector ref="RPlayerSelector"/>
    <!--  //TODO custom role order-->
    <div class="p-3 d-flex flex-wrap justify-content-center">
      <button type="button" class="btn btn-primary" @click="startGame()">Start Game</button>&nbsp;
      <button type="button" class="btn btn-primary" @click="loadGame()">Load Game</button>
    </div>
  </div>
</template>

<style scoped>

</style>
