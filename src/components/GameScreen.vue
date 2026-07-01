<script setup lang="ts">
import {createApp, onMounted, ref} from "vue";
import {Game, Player, TimePeriod} from "@/game";
import RoleTargets from "@/components/game/RoleTargets.vue";
import App from "@/App.vue";

const {game1} = defineProps<{ game1: Game }>()
const game = ref(game1)

function selectRole($event: { target: HTMLInputElement; }, player: Player, roleId: string) {
  let input = $event.target as HTMLInputElement
  player.role = input.checked ? roleId : null
}

function back() {
  game.value.save()
  const app = createApp(App)
  app.mount("#app")
}

onMounted(() => {
  scrollTo({top:0})
  console.log('Mounted')
})
</script>

<template>

  <div v-if="game.gameTime.period === TimePeriod.Night && game.getCurrentRole() !== undefined">

    <div class="head">
      <div class="head-bg text-center">
        <h1 class="text-center">
          🌑 Nacht {{ game.gameTime.number }} ({{ game.getProgress() }}) 🌑
        </h1>
        <div class="text-center fs-1">{{ game.getCurrentRole().icon }}</div>
        <div class="text-center fs-3"> {{ game.getCurrentRole().name }}</div>
        <div class="text-center" style="font-size: 0.85rem">
          {{ $t(game.getCurrentRole().id + '.description') }}
        </div>
        <div class="d-flex">
          <div class="col-1">

          </div>
          <div class="text-center align-content-center align-items-center col-10">
            <button class="btn btn-light" type="button" @click="game.prev()"><i class="bi bi-arrow-left"></i></button>
            <button class="btn btn-light" type="button" @click="game.next()"><i class="bi bi-arrow-right"></i></button>
          </div>
          <div class="col-1">
            <button type="button" class="btn btn-danger" title="Back to main menu" @click="back()">
              <i class="bi bi-box-arrow-left"></i></button>
          </div>
        </div>
      </div>
    </div>

    <div class="body-container">
      <div v-for="player in game.players.filter((p : Player) => p.alive)"
           class="h-100 d-flex flex-wrap player-selector">

        <div class="col-8 col-sm-9">
        <span v-if="game.gameTime.number === 1 && game.getCurrentRole().id !== 'dief'" class="">
          <input type="checkbox"
                 :disabled="player.role !== game.getCurrentRole().id && player.role != null"
                 :checked="player.role === game.getCurrentRole().id"
                 @click="selectRole($event,player,game.getCurrentRole().id)"/>
        </span>
          <span :class="player.role === game.getCurrentRole().id ? 'selected' : ''">
          {{ player.getIcon() }} {{ player.name }}
        </span>
          &nbsp;
          <span class="fs-6">
            {{ player.effectIcons() }}
        </span>
        </div>

        <div class="col-4 col-sm-3 fs-6">
          <RoleTargets :game="game" :player="player" night="first" icon="❤️" roleID="cupido" field="lover"/>
          <RoleTargets :game="game" :player="player" night="first" icon="👨‍🎓" roleID="wilde" field="wild_mentor"
                       action-target="other"/>
          <!---- Other Nights ---->
          <RoleTargets :game="game" :player="player" night="all" icon="🛌" roleID="surfer" field="surfer_location"/>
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
  </div>
  <!-- DAY -->
  <div v-else-if="game.gameTime.period === TimePeriod.Day">
    <div class="head text-center">
      <h1 class="text-center">
        ☀️ Dag {{ game.gameTime.number }} ☀️
      </h1>
      <button class="btn btn-light" type="button" @click="game.prev()"><i class="bi bi-arrow-left"></i></button>
      <button class="btn btn-light" type="button" @click="game.next()"><i class="bi bi-arrow-right"></i></button>
    </div>
    <div class="body-container">
      <div v-for="player in game.players"
           :class="(player.alive ? null : 'death') + ' ' + (player.survivedNight(game.players) ? null : 'killed') + ' player-selector'">
        <input type="checkbox" v-model="player.alive">
        {{ player.getIcon() }}{{ player.name }}
        <span>
        {{ player.effectIcons() }}
        <RoleTargets :game="game" :player="player" night="all" icon="👴" roleID="dorpsoudste"
                     field="village_elder_protection" action-target="self"/>
        <RoleTargets :game="game" :player="player" night="all" icon="🦊" roleID="vos" field="fox_power"
                     action-target="self"/>
      </span>

      </div>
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

.player-selector {
  border-radius: 5px;
  padding: 0.2em;
  font-size: 1.25rem
}

.player-selector:nth-child(even) {
  background-color: whitesmoke;
}

.player-selector:nth-child(odd) {
  background-color: lavender;
}

.head {
  position: sticky;
  top: 0;
  background-color: white;
}

.head-bg {
  background-color: beige;
  border-top-left-radius: 15px;
  border-top-right-radius: 15px;
  padding: 1em;
}

.body-container {
  background-color: beige;
  border-top-left-radius: 15px;
  border-top-right-radius: 15px;
}
</style>
