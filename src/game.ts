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
    rat?: boolean
    wolf_target?: boolean
    bad_wolf_target?: boolean
    witch_target?: boolean


    healer_protection?: boolean
    witch_protection?: boolean
    wild_mentor?: boolean

    fox_power?: boolean //true
    village_elder_protection?: boolean //true

    slut_location?: boolean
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
        if (this.gameData.lover) result += "❤️"
        if (this.gameData.rat) result += "🐀"
        return result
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
        if (this.gameTime.number === 1 && this.roleIndex === this.firstNightRoles.length
            || this.gameTime.number > 1 && this.roleIndex === this.nightRoles.length) {
            this.gameTime.number++
            this.roleIndex = 0
        }
    }

    prev() {
        if (this.roleIndex > 0) this.roleIndex--;
    }

    getCurrentRole() {
        return this.gameTime.number === 1 ? this.firstNightRoles[this.roleIndex] : this.nightRoles[this.roleIndex];
    }

    getProgress(): string {
        return `${this.roleIndex + 1}/${this.gameTime.number === 1 ? this.firstNightRoles.length : this.nightRoles.length}`
    }
}