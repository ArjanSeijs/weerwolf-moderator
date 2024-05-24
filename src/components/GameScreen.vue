<script setup lang="ts">
const props: { readonly gameOptions?: GameOptions } = defineProps(['gameOptions'])

import {baseRoles, characterRoles, fullMoonRoles, miscRoles, getIcon, roleOrder} from "@/roles";
import {ref} from "vue";
import {Game, GameOptions, Player} from "@/game";

let gameOptions = props.gameOptions ?? {
  selectedRoles: baseRoles.concat(...characterRoles).concat(...fullMoonRoles).concat(...miscRoles),
  players: ['Art', 'Beg', 'Cas', 'Dik', 'Els', 'Fin', 'Gus', 'Hil', 'Ike', 'Jas', 'Kim', 'Lw', 'Mik',
    'Nil', 'One', 'Pim', 'Que', 'Rik', 'Sus', 'Tim', 'Uru', 'Vie', 'Wil', 'Xan', 'Yas', 'Zil']
}

const game = ref(new Game(gameOptions))

function selectRole($event, player: Player, roleId: string) {
  let input = $event.target as HTMLInputElement
  player.role = input.checked ? roleId : null
}

function setLover($event, player: Player) {
  let input = $event.target as HTMLInputElement
  player.gameData.lover = input.checked
}

</script>

<template>
  <div class="bg">
    <h1 class="center" style="margin: 0; width: 100%">
      Night {{ game.gameTime.number }} ({{ game.getProgress() }})
    </h1>
    <div class="icon center">{{ game.getCurrentRole().icon }}</div>
    <br>
    <div class="text center"> {{ game.getCurrentRole().name }}</div>
    <button @click="game.prev()"><-</button>
    <button @click="game.next()">-></button>
    <hr>

    <div v-for="player in game.players">
      <span class="player-selector">
        <span v-if="game.gameTime.number === 1 && game.getCurrentRole().id !== 'dief'">
        <input type="checkbox"
               :disabled="player.role !== game.getCurrentRole().id && player.role != null"
               :checked="player.role === game.getCurrentRole().id"
               @click="selectRole($event,player,game.getCurrentRole().id)"/>
        </span>
        <!-- Player -->
        <span style="padding: 3px;"
              :class="player.role === game.getCurrentRole().id ? 'green player' : 'player'">
              {{ getIcon(player.role) }} {{ player.name }}
        </span>
        <span class="right">
          <span>
          {{ player.effectIcons() }}
          </span>
          <!-- Cupid Lover Selector -->
          <span v-if="game.gameTime.number === 1 && game.getCurrentRole().id === 'cupido'">
          <label for="heart-{$player}">|❤️</label>
          <input type="checkbox" id="heart-{$player}"
                 :checked="!!player.gameData.lover"
                 @click="setLover($event, player)">
          </span>
          <!-- Kleine wilde mentor -->

          <!---- Other Nights ---->
          <!-- Slut other home -->
          <!-- Witch Kill -->
          <!-- Witch Protect -->
          <!-- Healer Protect -->
          <!-- Wolf kill -->
          <!-- Bad Wolf kill -->
          <!-- Ancient Wolf kill -->
          <!-- White Wolf kill -->
          <!-- Fluit Player Choose -->
        </span>
      </span>
      <hr>
    </div>
  </div>
</template>

<style scoped>

.icon {
  font-size: min(30vw, 3em);
}

.player-selector {
  font-size: min(30vw, 1em);
  padding: 3px;
  display: block;
}

.right {
  float: right;
}

.text {
  font-size: min(5vw, 3em);
  height: min(15vw, 12em);
}

.center {
  text-align: center;
  margin: auto;
  width: 50%;
}

.bg {
  align-self: center;
  min-height: 100vh;
  min-width: 50vw;
  /*background-color: darkgrey; /*Debugging purposes*/
}
</style>
