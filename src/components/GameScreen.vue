<script setup lang="ts">
import {Ref, ref} from "vue";
import {Game, GameOptions, Player, TimePeriod} from "@/game";
import RoleTargets from "@/components/game/RoleTargets.vue";
import {getIcon} from "@/roleUtil";

const {game1} = defineProps<{ game1 : Game }>()
const game = ref(game1)
// const game = ref(new Game(props.gameOptions))

function selectRole($event, player: Player, roleId: string) {
  let input = $event.target as HTMLInputElement
  player.role = input.checked ? roleId : null
}
</script>

<template>
  <div class="bg" v-if="game.gameTime.period === TimePeriod.Night && game.getCurrentRole() !== undefined">
    <h1 class="center">
      🌑 Night {{ game.gameTime.number }} ({{ game.getProgress() }}) 🌑
    </h1>
    <div class="icon center">{{ game.getCurrentRole().icon }}</div>
    <br>
    <div class="text center"> {{ game.getCurrentRole().name }}</div>
    <button @click="game.prev()"><-</button>
    <button @click="game.next()">-></button>
    <hr>

    <div v-for="player in game.players.filter((p : Player) => p.alive)">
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
        </span>
      </span>
      <hr>
    </div>
  </div>
  <!-- DAY -->
  <div class="bg" v-else-if="game.gameTime.period === TimePeriod.Day">

    <h1 class="center">
      ☀️ Day {{ game.gameTime.number }} ☀️
    </h1>
    <button @click="game.prev()"><-</button>
    <button @click="game.next()">-></button>
    <hr>
    <div v-for="player in game.players"
         :class="(player.alive ? null : 'death') + ' ' + (player.survivedNight(game.players) ? null : 'killed')">
      <input type="checkbox" v-model="player.alive">
      {{ getIcon(player.role) }}{{ player.name }}
      <span class="right">
        {{ player.effectIcons() }}
        <RoleTargets :game="game" :player="player" night="all" icon="👴" roleID="dorpsoudste"
                     field="village_elder_protection" action-target="self"/>
        <RoleTargets :game="game" :player="player" night="all" icon="🦊" roleID="vos" field="fox_power"
                     action-target="self"/>
      </span>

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
