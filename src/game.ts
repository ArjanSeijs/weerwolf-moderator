import {Role} from "./roles";
import {getIcon, getRoleFromId} from "./roleUtil";

export enum TimePeriod {
    Day,
    Night
}

export type GameTime = {
    period: TimePeriod
    number: number
}

export type PlayerData = {
    lover?: boolean
    wild_mentor?: boolean

    rat?: boolean
    also_werewolf?: boolean

    wolf_target?: boolean
    bad_wolf_target?: boolean
    white_wolf_target?: boolean;
    witch_target?: boolean
    healer_protection?: boolean
    witch_protection?: boolean
    surfer_location?: boolean

    fox_power?: boolean //true
    village_elder_protection?: boolean //true
};

export class Player {
    name: string
    role?: string
    alive: boolean
    gameData: PlayerData

    constructor(name: string) {
        this.name = name
        this.gameData = {}
        this.alive = true
    }

    effectIcons() {
        let result = ""
        if (this.gameData.surfer_location) result += "🛌"
        if (this.gameData.healer_protection) result += "⚕️"
        if (this.gameData.witch_protection) result += "🛡️"

        if (this.gameData.wolf_target || this.gameData.bad_wolf_target || this.gameData.white_wolf_target) result += "🐺️"
        if (this.gameData.witch_target) result += "🧪"

        if (this.gameData.village_elder_protection) result += "👴"
        if (this.gameData.fox_power) result += "🦊"

        if (this.gameData.rat) result += "🐀"
        if (this.gameData.wild_mentor) result += "👨‍🎓"
        if (this.gameData.lover) result += "❤️"
        return result
    }

    getIcon() {
        let result = getIcon(this.role)
        if (this.gameData.also_werewolf) result += "🐶"
        return result
    }

    survivedNight(players: Player[], acc: Player[] = []): boolean {
        if (acc.indexOf(this) > -1) return true;
        if (this.gameData.lover) {
            let lover_death = players
                .filter(p => p != this)
                .filter(p => p.gameData.lover)
                .filter(p => !p.survivedNight(players, [...acc, this]))
                .length > 0;
            if (lover_death) return false
        }
        if (this.role === "surfer") {
            let location = players.filter(p => p.gameData.surfer_location && p !== this)[0]
            if (location !== undefined) return location.survivedNight(players, [...acc, this])
        }

        let killed = this.gameData.wolf_target || this.gameData.bad_wolf_target || this.gameData.witch_target
        let protection = this.gameData.healer_protection || this.gameData.witch_protection || this.gameData.village_elder_protection
        return (!killed || protection)
    }

    nextNight() {
        this.gameData.wolf_target = false
        this.gameData.bad_wolf_target = false
        this.gameData.white_wolf_target = false
        this.gameData.witch_target = false
        this.gameData.healer_protection = false
        this.gameData.witch_protection = false
        this.gameData.surfer_location = false
    }

    toJSON(): any {
        return {
            name: this.name,
            role: this.role,
            alive: this.alive,
            gameData: this.gameData,
        }
    }

    static fromJSON(json: any): Player {
        let player = new Player(json.name)
        player.alive = json.alive
        player.gameData = json.gameData
        player.role = json.role
        return player
    }
}

function isFunction(obj: boolean | ((game: Game) => boolean)): obj is (game: Game) => boolean {
    return typeof obj === "function";
}

export type GameOptions = { selectedRoles: Array<Role>, players: Array<string> };

export class Game {
    gameOptions: GameOptions
    gameTime: GameTime
    players: Array<Player>
    private roleIndex: number
    private firstNightRoles: Role[];
    private nightRoles: Role[];

    constructor(gameOptions: GameOptions) {
        this.gameOptions = gameOptions
        this.gameTime = {number: 1, period: TimePeriod.Night}
        this.players = gameOptions.players.map((name) => new Player(name))
        this.roleIndex = 0

        this.firstNightRoles = gameOptions.selectedRoles.filter(role => role.firstNight)
        this.nightRoles = gameOptions.selectedRoles.filter(role => role.night)
    }

    __updateNightRoles__() {
        this.nightRoles = this.gameOptions.selectedRoles.filter(role => isFunction(role.night) ? role.night(this) : role.night)
    }

    next() {
        this.roleIndex++;
        if (this.firstNightRoles.length === 0 || this.nightRoles.length === 0) {
            this.roleIndex = -1;
            alert('No roles during the night! Is the game over?')
            return
        }
        if (this.gameTime.period === TimePeriod.Day) {
            for (let player of this.players) {
                player.nextNight()
            }
            this.__updateNightRoles__()
            this.gameTime.number++
            this.roleIndex = 0
            this.gameTime.period = TimePeriod.Night
        } else if (this.__nextNight__()) {
            this.gameTime.period = TimePeriod.Day
            if (this.gameTime.number === 1) {
                this.players.filter(p => p.role === "dorpsoudste").forEach(p => p.gameData.village_elder_protection = true)
                this.players.filter(p => p.role === "vos").forEach(p => p.gameData.fox_power = true)
            }
            for (let player of this.players) {
                if (!player.survivedNight(this.players)) player.alive = false
            }
        }
        this.save()
    }

    private __nextNight__() {
        return (this.gameTime.number === 1 && this.roleIndex === this.firstNightRoles.length)
            || (this.gameTime.number > 1 && this.roleIndex === this.nightRoles.length);
    }

    prev() {
        if (this.roleIndex > 0) this.roleIndex--;
        this.save()
    }

    getCurrentRole(): Role | undefined {
        return this.gameTime.number === 1 ? this.firstNightRoles[this.roleIndex] : this.nightRoles[this.roleIndex];
    }

    getProgress(): string {
        return `${this.roleIndex + 1}/${this.gameTime.number === 1 ? this.firstNightRoles.length : this.nightRoles.length}`
    }

    getPlayersWithRole(roleId: string): Player[] {
        return this.players.filter(player => player.role === roleId);
    }

    toJSON(): any {
        return {
            gameOptions: this.gameOptions,
            gameTime: this.gameTime,
            players: this.players.map(p => p.toJSON()),
            roleIndex: this.roleIndex,
            firstNightRoles: this.firstNightRoles.map(role => role.id),
            nightRoles: this.nightRoles.map(role => role.id)
        }
    }

    setValuesFromJson(json: any) {
        this.roleIndex = json.roleIndex;
        this.gameTime = json.gameTime
        this.players = json.players.map((player: any) => Player.fromJSON(player))
        this.firstNightRoles = json.firstNightRoles.map((role : string) => getRoleFromId(role))
        this.nightRoles = json.nightRoles.map((role : string) => getRoleFromId(role))
    }

    save() {
        let json = this.toJSON()
        localStorage.setItem("game", JSON.stringify(json))
    }

    static fromJSON(json: any) {
        let game = new Game(json.gameOptions)
        game.setValuesFromJson(json)
        return game
    }
}
