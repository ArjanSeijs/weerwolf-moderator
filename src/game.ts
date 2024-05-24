import {Role, roleOrder} from "./roles";

export enum TimePeriod {
    Day,
    Night
}

export type GameTime = {
    period: TimePeriod
    number: number
}

export type GameData = {
    lover?: boolean
    wild_mentor?: boolean

    rat?: boolean

    wolf_target?: boolean
    bad_wolf_target?: boolean
    white_wolf_target?: boolean;
    witch_target?: boolean
    healer_protection?: boolean
    witch_protection?: boolean
    slut_location?: boolean

    fox_power?: boolean //true
    village_elder_protection?: boolean //true
};

export class Player {
    name: string
    role?: string
    gameData: GameData

    constructor(name: string) {
        this.name = name
        this.gameData = {}
    }

    effectIcons() {
        let result = ""
        if (this.gameData.slut_location) result += "🛌"
        if (this.gameData.healer_protection) result += "⚕️"
        if (this.gameData.witch_protection) result += "🛡️"

        if (this.gameData.wolf_target) result += "🐺️"
        if (this.gameData.bad_wolf_target) result += "🐺️"
        if (this.gameData.white_wolf_target) result += "🐺️"
        if (this.gameData.witch_target) result += "🧪"

        // if (this.gameData.village_elder_protection) result += "👴"
        // if (this.gameData.fox_power) result += "🦊"

        if (this.gameData.rat) result += "🐀"
        if (this.gameData.wild_mentor) result += "🧑‍🏫"
        if (this.gameData.lover) result += "❤️"
        return result
    }

    nextNight() {
        this.gameData.wolf_target = false
        this.gameData.bad_wolf_target = false
        this.gameData.white_wolf_target = false
        this.gameData.witch_target = false
        this.gameData.healer_protection = false
        this.gameData.witch_protection = false
        this.gameData.slut_location = false
    }
}

export type GameOptions = { selectedRoles: Array<Role>, players: Array<string> };

export class Game {
    gameOptions: GameOptions
    gameTime: GameTime
    players: Array<Player>
    private roleIndex: number
    private readonly firstNightRoles: Role[];
    private readonly nightRoles: Role[];

    constructor(gameOptions: GameOptions) {
        this.gameOptions = gameOptions
        this.gameTime = {number: 1, period: TimePeriod.Night}
        this.players = gameOptions.players.map((name) => new Player(name))
        this.roleIndex = 0

        let compareFn = (a: Role, b: Role) => roleOrder.indexOf(a.id) - roleOrder.indexOf(b.id);
        this.firstNightRoles = gameOptions.selectedRoles.filter(role => role.firstNight).sort(compareFn);
        this.nightRoles = gameOptions.selectedRoles.filter(role => role.night).sort(compareFn);
    }

    next() {
        this.roleIndex++;
        if (this.firstNightRoles.length === 0 || this.nightRoles.length === 0) {
            this.roleIndex = -1;
            alert('No roles during the night! Is the game over?')
            return
        }
        if (this.gameTime.period === TimePeriod.Day) {
            this.gameTime.number++
            this.roleIndex = 0
            this.gameTime.period = TimePeriod.Night
            for (let player of this.players) {
                player.nextNight()
            }
        } else {
            if ((this.gameTime.number === 1 && this.roleIndex === this.firstNightRoles.length)
                || (this.gameTime.number > 1 && this.roleIndex === this.nightRoles.length)) {
                this.gameTime.period = TimePeriod.Day
            }
        }
    }

    prev() {
        if (this.roleIndex > 0) this.roleIndex--;
    }

    getCurrentRole(): Role | undefined {
        return this.gameTime.number === 1 ? this.firstNightRoles[this.roleIndex] : this.nightRoles[this.roleIndex];
    }

    getProgress(): string {
        return `${this.roleIndex + 1}/${this.gameTime.number === 1 ? this.firstNightRoles.length : this.nightRoles.length}`
    }
}