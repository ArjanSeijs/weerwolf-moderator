import {baseRoles, characterRoles, fullMoonRoles, miscRoles, Role} from "./roles";

export let allRoles: Array<Role> = baseRoles.concat(fullMoonRoles).concat(characterRoles).concat(miscRoles)

const RoleMap: { [key: string]: Role } = allRoles.reduce(
    (previousValue, currentValue) => ({...previousValue, ...{[currentValue.id]: currentValue}}),
    {} as { [key: string]: Role }
)

export function getIcon(roleId: string) {
    return RoleMap[roleId]?.icon ?? ""
}

export function getRoleFromId(roleId: string) {
    return RoleMap[roleId];
}

export let roleOrder = ["dief", "toneelspeler", "meisje", "surfer", "cupido", "raadsheer", "tweeling", "drieling",
    "wilde", "beer", "dorpsoudste", "ziener", "vos", "genezer", "weerwolf", "oerwolf", "grote_boze_wolf", "heks",
    "witte_weerwolf", "zigeunerin", "fluitspeler"]
