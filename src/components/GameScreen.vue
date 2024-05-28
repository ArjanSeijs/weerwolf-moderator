<script setup lang="ts">
import {baseRoles, characterRoles, fullMoonRoles, miscRoles, getIcon} from "@/roles";
import {ref} from "vue";
import {Game, GameOptions, Player, TimePeriod} from "@/game";
import Role from "@/components/game/Role.vue";

const props: { readonly gameOptions?: GameOptions } = defineProps(['gameOptions'])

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
</script>

<template>
  <div class="bg" v-if="game.gameTime.period === TimePeriod.Night && game.getCurrentRole() !== undefined">
    <h1 class="center" style="margin: 0; width: 100%">
      🌑 Night {{ game.gameTime.number }} ({{ game.getProgress() }}) 🌑
    </h1>
    <div class="icon center">{{ game.getCurrentRole().icon }}</div>
    <br>
    <div class="text center"> {{ game.getCurrentRole().name }}</div>
    <button @click="game.prev()"><-</button>
    <button @click="game.next()">-></button>
    <hr>

    <div v-for="player in game.players.filter(p => p.alive)">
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
          <Role :game="game" :player="player" night="first" icon="❤️" roleID="cupido" field="lover"/>
          <Role :game="game" :player="player" night="first" icon="🧑‍🏫" roleID="wilde" field="wild_mentor"/>
          <!---- Other Nights ---->
          <Role :game="game" :player="player" night="all" icon="🛌" roleID="slet" field="slut_location"/>
          <Role :game="game" :player="player" night="all" icon="⚕️" roleID="genezer" field="healer_protection"/>
          <Role :game="game" :player="player" night="all" icon="🛡️" roleID="heks" field="witch_protection"/>

          <Role :game="game" :player="player" night="all" icon="🐺️" roleID="weerwolf" field="wolf_target"/>
          <Role :game="game" :player="player" night="all" icon="🐺️" roleID="grote_boze_wolf" field="bad_wolf_target"/>
          <Role :game="game" :player="player" night="all" icon="🐺️" roleID="witte_weerwolf" field="white_wolf_target"/>

          <Role :game="game" :player="player" night="all" icon="🧪" roleID="heks" field="witch_target"/>

          <!--          <Role :game="game" :player="player" night="all" icon="🐺️" roleID="oerwolf" field="white_wolf_target"/>-->
          <!--          <Role :game="game" :player="player" night="all" icon="👴" roleID="dorpsoudste" field="village_elder_protection"/>-->
          <!--          <Role :game="game" :player="player" night="all" icon="🦊"roleID="vos" field="fox_power"/>-->

          <Role :game="game" :player="player" night="all" icon="🐀" roleID="fluitspeler" field="rat"/>
        </span>
      </span>
      <hr>
    </div>
  </div>
  <!-- DAY -->
  <div class="bg" v-else-if="game.gameTime.period === TimePeriod.Day">

    <h1 class="center" style="margin: 0; width: 100%">
      ☀️ Day {{ game.gameTime.number }} ☀️
    </h1>
    <button @click="game.prev()"><-</button>
    <button @click="game.next()">-></button>
    <hr>
    <div v-for="player in game.players" :class="(player.alive ? null : 'death') + ' ' + (player.survivedNight(game.players) ? null : 'killed')">
      <input type="checkbox" v-model="player.alive">
      {{getIcon(player.role)}}{{ player.name}} <span class="right">{{player.effectIcons() }}</span>
    </div>
  </div>
  <!--  -->
  <span class="bg" v-else>
    No Roles Selected!
  </span>
</template>

<style scoped>

.death {
  text-decoration: line-through;
}

.killed {
  color: red;
}

.icon {
  font-size: min(30vw, 3em);
}

.player-selector {
  font-size: min(30vw, 1.5em);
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
  min-height: 100vh;
  min-width: 50vw;
  /*background-color: darkgrey; /*Debugging purposes*/
}
</style>
