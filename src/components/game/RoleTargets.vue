<script setup lang="ts">
import {Game, Player, TimePeriod} from "@/game";

const {game, player, night, icon, roleID, field, actionTarget} = defineProps<{
  game: Game,
  player: Player,
  night: string,
  icon: string,
  roleID: string,
  field: string,
  actionTarget?: string
}>()

function doRender() {
  if (game.gameTime.period === TimePeriod.Day) {
    return player.role === roleID;
  } else {
    if (game.getCurrentRole()?.id !== roleID) return false;
    else return game.gameTime.number === 1 && night === 'first' || night === 'all';
  }
}
</script>

<template>
  <span v-if="doRender()" class="float-end border h-100">
  <label :for="field+'_'+player.name">{{ icon }}</label>
  <input type="checkbox"
         :id="field+'_'+player.name"
         :checked="!!player.gameData[field]"
         :disabled="(actionTarget === 'self' && roleID !== player.role) ||
          (actionTarget === 'other' && roleID === player.role)"
         v-model="player.gameData[field]"
  >
  </span>
</template>

<style scoped>

</style>