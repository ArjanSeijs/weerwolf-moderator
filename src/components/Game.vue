<script setup lang="ts">
import {baseRoles, characterRoles, fullMoonRoles, miscRoles, Player, roleOrder} from "@/roles";
import {Ref, ref} from "vue";



let gameOptions = {
  roles: baseRoles.concat(...characterRoles).concat(...fullMoonRoles).concat(...miscRoles),
  players: ['Art', 'Beg', 'Cas', 'Dik', 'Els', 'Fin', 'Gus', 'Hil', 'Ike', 'Jas', 'Kim', 'Lw', 'Mik',
    'Nil', 'One', 'Pim', 'Que', 'Rik', 'Sus', 'Tim', 'Uru', 'Vie', 'Wil', 'Xan', 'Yas', 'Zil']
}
let firstNightRoles = gameOptions.roles.filter(role => role.firstNight).sort((a, b) => roleOrder.indexOf(a.id) - roleOrder.indexOf(b.id));
let nightRoles = gameOptions.roles.filter(role => role.night).sort((a, b) => roleOrder.indexOf(a.id) - roleOrder.indexOf(b.id));
let players: Ref<Array<Player>> = ref(gameOptions.players.map(name => ({name, role: null, gameData: {}})))

let night = ref(1)
let roleIndex = ref(0)

function next() {
  roleIndex.value++;
  if (night.value === 1) {
    if (roleIndex.value === firstNightRoles.length) {
      night.value++
      roleIndex.value = 0
    }
  } else {
    if (roleIndex.value === nightRoles.length) {
      night.value++
      roleIndex.value = 0
    }
  }
}

function prev() {
  if (roleIndex.value > 0) roleIndex.value--;
}

function getIcon(roleId: string) {
  let roles = gameOptions.roles.filter(r => r.id === roleId);
  return roles.length > 0 ? roles[0].icon : ""
}

function selectRole($event, player: Player, roleId: string) {
  let input = $event.target as HTMLInputElement
  player.role = input.checked ? roleId : null
}

function setLover($event, player: Player) {
  let input = $event.target as HTMLInputElement
  player.gameData.lover = input.checked
}

function playerIcons(player: Player) {
  let result = ""
  if (player.gameData.lover) result += "❤️"
  if (player.gameData.rat) result += "🐀"
  return result
}

function getRoles() {
  return night.value === 1 ? firstNightRoles : nightRoles
}
</script>

<template>
  <div class="bg">
    <h1 class="center" style="margin: 0; width: 100%">
      Night {{night}} ({{roleIndex + 1}}/{{getRoles().length}})
    </h1>
    <div class="icon center">{{getRoles()[roleIndex].icon}}</div>
    <br>
    <div class="text center"> {{getRoles()[roleIndex].name}}</div>
    <button @click="prev()"><-</button>
    <button @click="next()">-></button>
    <hr>

    <div v-for="player in players">
      <span class="player-selector">
        <span v-if="night === 1 && getRoles()[roleIndex].id !== 'dief'">
        <input type="checkbox"
               :disabled="player.role !== firstNightRoles[roleIndex].id && player.role != null"
               :checked="player.role === firstNightRoles[roleIndex].id"
               @click="selectRole($event,player,firstNightRoles[roleIndex].id)"/>
        </span>
        <!-- Player -->
        <span style="padding: 3px;"
              :class="player.role === getRoles()[roleIndex].id ? 'green player' : 'player'">
              {{getIcon(player.role)}} {{player.name}}
        </span>
        <span class="right">
          <span>
          {{playerIcons(player)}}
          </span>
          <!-- Cupid Lover Selector -->
          <span v-if="night === 1 && firstNightRoles[roleIndex].id === 'cupido'">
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
