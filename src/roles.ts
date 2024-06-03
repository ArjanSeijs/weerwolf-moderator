import {Game} from "./game";

export type Role = {
    icon: string,
    name: string,
    firstNight: boolean
    night: boolean | ((game: Game) => boolean)
    id: string
    description?: string
}

//https://www.youtube.com/watch?v=AjMsrWGKPGI
export let baseRoles: Array<Role> = [
    // Base Game
    {
        id: "dorpeling",
        name: "Dorpeling",
        icon: "😀",
        firstNight: false,
        night: false
    },
    {
        id: "weerwolf",
        name: "Weerwolf",
        icon: "🐺",
        firstNight: true,
        night: true
    },
    {
        id: "heks",
        name: "Heks",
        icon: "🧙‍♀️",
        firstNight: true,
        night: true
    }, // Two Drinks
    {
        id: "cupido",
        name: "Cupido",
        icon: "💘",
        firstNight: true,
        night: false
    },
    {
        id: "ziener",
        name: "Ziener",
        icon: "🕵️‍♀️",
        firstNight: true,
        night: true
    },
    {
        id: "meisje",
        name: "Onschuldige Meisje",
        icon: "🛌",
        firstNight: true,
        night: false
    },
    {
        id: "dief",
        name: "Dief",
        icon: "🦹‍♂️",
        firstNight: true,
        night: false
    },
    {
        id: "jager",
        name: "Jager",
        icon: "🏹",
        firstNight: false,
        night: false
    },
]
export let fullMoonRoles: Array<Role> = [
    {
        id: "fluitspeler",
        name: "Fluitspeler",
        icon: "🕺",
        firstNight: true,
        night: true
    }, // Betover spelers
    {
        id: "dorpsgek",
        name: "Dorpsgek",
        icon: "😵",
        firstNight: false,
        night: false
    },  // Cant be killed by villagers
    {
        id: "dorpsoudste",
        name: "Dorpsoudste",
        icon: "👴",
        firstNight: true,
        night: false
    }, // Survives one werewolf attack
    {
        id: "zondebok",
        name: "Zondebok",
        icon: "🐐",
        firstNight: false,
        night: false
    },  // dies on tie
    {
        id: "genezer",
        name: "Genezer",
        icon: "🚑",
        firstNight: true,
        night: false
    },  // Protect one, only one in row (except innocent girl)
]
export let characterRoles: Array<Role> = [
    {
        id: "engel",
        name: "Engel",
        icon: "👼",
        firstNight: false,
        night: false
    }, // If dies on fire wins
    {
        id: "dienstmeisje",
        name: "Toegewijde Dienstmeisje",
        icon: "👩‍🔧",
        firstNight: false,
        night: false
    },  // Pick role of first dying player
    {
        id: "wolfshond",
        name: "Wolfshond",
        icon: "🐶",
        firstNight: false,
        night: false
    },   // Choose werewolf or villager
    {
        id: "ridder",
        name: "Ridder met het Roestige Zwaard",
        icon: "🛡️",
        firstNight: false,
        night: false
    }, // Kill werewolf on left next night
    {
        id: "wilde",
        name: "Kleine Wilde",
        icon: "👶",
        firstNight: true,
        night: false
    },  // Choose idol
    {
        id: "tweeling",
        name: "Twee Gezusters",
        icon: "🧑‍🤝‍🧑",
        firstNight: true,
        night: false
    },  // See other twin
    {
        id: "drieling",
        name: "Drie Gebroeders",
        icon: "👨‍👩‍👦️",
        firstNight: true,
        night: false
    },  // See other triplets
    {
        id: "vos",
        name: "Vos",
        icon: "🦊",
        firstNight: true,
        night: true
    },   // Check if one person or neighbours is werewolf. Loses power once wrong.
    {
        id: "oerwolf",
        name: "Besmettelijke Oerwolf ",
        icon: "🐺",
        firstNight: true,
        night: true
    }, // Can change one person into werewolf once.
    {
        id: "grote_boze_wolf",
        name: "Grote Boze Wolf ",
        icon: "🐺",
        firstNight: true,
        night: (game) => game.players.some(p => p.role === "weerwolf" && !p.alive)
    },  // Can kill another player until werewolf is dead.
    {
        id: "zigeunerin",
        name: "Zigeunerin",
        icon: "😀",
        firstNight: true,
        night: true
    },    // Something with special card
    {
        id: "raadsheer",
        name: "Stotterende Raadsheer",
        icon: "👑",
        firstNight: true,
        night: false
    }, // Can prevent villager kill with secret handsign
    {
        id: "toneelspeler",
        name: "Toneelspeler",
        icon: "🤵",
        firstNight: true,
        night: (game) => game.gameTime.number <= 4,
        description : "Kiest een overgebleven rol in het midden."
    },  // Choose one of three cards (no werewolf). Plays role untill next night. Only role once
    {
        id: "sektarier",
        name: "Verschrikkelijke Sektariër",
        icon: "🧙",
        firstNight: false,
        night: false
    },    // Kill other half
    {
        id: "omroeper",
        name: "Omroeper",
        icon: "🎙️",
        firstNight: false,
        night: false
    },  // Something with card
]

// == Homebrew & Misc ==
export let miscRoles: Array<Role> = [
    {
        id: "slet",
        name: "Slet",
        icon: "🛌",
        firstNight: true,
        night: true
    }, // Can choose other home
    {
        id: "witte_weerwolf",
        name: "Witte Weerwolf",
        icon: "🐺️",
        firstNight: true,
        night: (game) => game.gameTime.number % 2 === 1,
        description: "Eet een andere weerwolf op"
    }, // Wolf
    {
        id: "beer",
        name: "Titus & zijn Dansende Beer",
        icon: "🐻",
        firstNight: true,
        night: false
    }, // Growl if werewolf left or right of him
]