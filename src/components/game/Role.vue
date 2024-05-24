<script setup lang="ts">
const {game, player, night, icon, roleID, field} = defineProps(['game', 'player', 'night', 'icon', 'roleID', 'field'])

function doRender() {
  if (game.getCurrentRole().id !== roleID) return false;
  return game.gameTime.number === 1 && night === 'first' || night === 'all';


}
</script>

<template>
  <span v-if="doRender()">
  <label :for="field+'_'+player.name">|{{ icon }}</label>
  <input type="checkbox"
         :id="field+'_'+player.name"
         :checked="!!player.gameData[field]"
         v-model="player.gameData[field]"
  >
  </span>
</template>

<style scoped>

</style>