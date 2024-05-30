<script setup lang="ts">
import {ref} from "vue";
import {Game, Player, TimePeriod} from "@/game";
import RoleTargets from "@/components/game/RoleTargets.vue";
import {getIcon} from "@/roleUtil";

const {game1} = defineProps<{ game1: Game }>()
const game = ref(game1)

function selectRole($event, player: Player, roleId: string) {
  let input = $event.target as HTMLInputElement
  player.role = input.checked ? roleId : null
}
</script>

<template>
  <div v-if="game.gameTime.period === TimePeriod.Night && game.getCurrentRole() !== undefined">
    <div class="head align-content-center">
      <h1 class="text-center">
        🌑 Night {{ game.gameTime.number }} ({{ game.getProgress() }}) 🌑
      </h1>
      <div class="text-center fs-1">{{ game.getCurrentRole().icon }}</div>
      <br>
      <div class="text-center fs-3"> {{ game.getCurrentRole().name }}</div>
      <div class="text-center align-content-center align-items-center">
      <button class="btn btn-light" type="button" @click="game.prev()"><-</button>
      <button class="btn btn-light" type="button" @click="game.next()">-></button>
      </div>
      <hr>
    </div>

    <div v-for="player in game.players.filter((p : Player) => p.alive)" class="h-100 d-flex flex-wrap fs-5 border">
      <div class="col-8 col-sm-9">
      <span v-if="game.gameTime.number === 1 && game.getCurrentRole().id !== 'dief'" class="">
        <input type="checkbox"
               :disabled="player.role !== game.getCurrentRole().id && player.role != null"
               :checked="player.role === game.getCurrentRole().id"
               @click="selectRole($event,player,game.getCurrentRole().id)"/>
      </span>
        <span :class="player.role === game.getCurrentRole().id ? 'selected' : ''">
        {{ getIcon(player.role) }} {{ player.name }}
      </span>
        &nbsp;
        <span class="fs-6">
          {{ player.effectIcons() }}
      </span>
      </div>
      <div class="col-4 col-sm-3 fs-6">
        <RoleTargets :game="game" :player="player" night="first" icon="❤️" roleID="cupido" field="lover"/>
        <RoleTargets :game="game" :player="player" night="first" icon="🧑‍🏫" roleID="wilde" field="wild_mentor"
                     action-target="other"/>
        <!---- Other Nights ---->
        <RoleTargets :game="game" :player="player" night="all" icon="🛌" roleID="slet" field="slut_location"/>
        <RoleTargets :game="game" :player="player" night="all" icon="⚕️" roleID="genezer" field="healer_protection"/>
        <RoleTargets :game="game" :player="player" night="all" icon="🛡️" roleID="heks" field="witch_protection"/>

        <RoleTargets :game="game" :player="player" night="all" icon="🐺️" roleID="weerwolf" field="wolf_target"
                     action-target="other"/>
        <RoleTargets :game="game" :player="player" night="all" icon="🐺️" roleID="grote_boze_wolf"
                     field="bad_wolf_target" action-target="other"/>
        <RoleTargets :game="game" :player="player" night="all" icon="🐺️" roleID="witte_weerwolf"
                     field="white_wolf_target" action-target="other"/>

        <RoleTargets :game="game" :player="player" night="all" icon="🧪" roleID="heks" field="witch_target"/>
        <RoleTargets :game="game" :player="player" night="all" icon="🐶" roleID="oerwolf" field="also_werewolf"
                     action-target="other"/>
        <RoleTargets :game="game" :player="player" night="all" icon="🐀" roleID="fluitspeler" field="rat"
                     action-target="other"/>
      </div>
    </div>
  </div>
  <!-- DAY -->
  <div v-else-if="game.gameTime.period === TimePeriod.Day">
    <h1>
      ☀️ Day {{ game.gameTime.number }} ☀️
    </h1>
    <button @click="game.prev()"><-</button>
    <button @click="game.next()">-></button>
    <hr>
    <div v-for="player in game.players"
         :class="(player.alive ? null : 'death') + ' ' + (player.survivedNight(game.players) ? null : 'killed')">
      <input type="checkbox" v-model="player.alive">
      {{ getIcon(player.role) }}{{ player.name }}
      <span>
        {{ player.effectIcons() }}
        <RoleTargets :game="game" :player="player" night="all" icon="👴" roleID="dorpsoudste"
                     field="village_elder_protection" action-target="self"/>
        <RoleTargets :game="game" :player="player" night="all" icon="🦊" roleID="vos" field="fox_power"
                     action-target="self"/>
      </span>

    </div>
  </div>
  <!--  -->
  <span v-else>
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

.selected {
  color: green;
}

.head {
  position: -webkit-sticky; /* Safari */
  position: sticky;
  top: 0;
  background-color: white;
}
</style>
