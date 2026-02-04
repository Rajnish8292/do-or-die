enum AnimationsName {
    IDLE = "idle",
    DEVIL_GUN_ROLL = "devil_gun_roll",
    DEVIL_GUN_SHOOT_EMPTY = "devil_gun_shoot_empty",
    DEVIL_GUN_SHOOT_LOADED = "devil_gun_shoot_loaded",
    PLAYER_GUN_SHOOT_EMPTY = "player_gun_shoot_empty",
    PLAYER_GUN_SHOOT_LOADED = "player_gun_shoot_loaded",
}

const ANIMATIONS : Record<AnimationsName, {player : string, gun : string, devil : string}> = {
     [AnimationsName.IDLE]: {
        player: "Action_player_idle",
        gun: "0Gun_(Devil)_00(bake)",
        devil: "2Devil_Idle0"
    },
    [AnimationsName.DEVIL_GUN_ROLL] : {
        player: "Action_player_idle",
        gun: "0Gun_(Devil)_00(bake)",
        devil: "0Devil_Rolletspin_00"
    },
    [AnimationsName.DEVIL_GUN_SHOOT_EMPTY] : {
        player: "Action_player_idle",
        gun: "1Gun_(Devil_ShootEMp)_02(Bake)",
        devil : "1Devil_empty_02"
    },
    [AnimationsName.DEVIL_GUN_SHOOT_LOADED] : {
        player: "Action_player_idle",
        gun: "2Gun_(DevilLoaded)_02(Bake)",
        devil: "2Devil_loaded_02"
    },
    [AnimationsName.PLAYER_GUN_SHOOT_EMPTY] : {
        player: "3Player_01",
        gun : "3_gun(player_01)(Baked)",
        devil : "2Devil_Idle0"
    },
    [AnimationsName.PLAYER_GUN_SHOOT_LOADED] : {
        player: "3Player_02",
        gun : "3_gun(player_02)(Baked)",
        devil: "2Devil_Idle0"
    }

}

export {
    AnimationsName, 
    ANIMATIONS
}