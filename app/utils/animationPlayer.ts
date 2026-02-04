import devil from "../game/models/devil";
import gun from "../game/models/gun";
import player from "../game/models/player";
import * as THREE from "three"
import { AnimationsName, ANIMATIONS } from "../constants/animations";

class AnimationPlayer {
    devil : devil;
    gun : gun;
    player: player;
    actions: {
        devil : Record<string, THREE.AnimationAction>,
        gun :  Record<string, THREE.AnimationAction>,
        player:  Record<string, THREE.AnimationAction>
    };
    currentAction: {
        devil : THREE.AnimationAction ,
        gun : THREE.AnimationAction ,
        player: THREE.AnimationAction
    } | null

    mixer: {
        devil : THREE.AnimationMixer,
        gun: THREE.AnimationMixer,
        player: THREE.AnimationMixer
    }
    constructor(devil : devil, gun : gun, player: player) {

        this.devil = devil;
        this.gun = gun;
        this.player = player;

        this.actions = {
            devil: {} as Record<string, THREE.AnimationAction>,
            gun: {} as Record<string, THREE.AnimationAction>,
            player : {} as Record<string, THREE.AnimationAction>
        }

        this.currentAction = null;


        this.mixer = {
            devil: new THREE.AnimationMixer(devil),
            gun: new THREE.AnimationMixer(gun),
            player: new THREE.AnimationMixer(player)
        }


        this.mapAnimationActions();

    }


    mapAnimationActions() {
        console.log("devil animation", this.devil.animationClips);
        console.log("player animation", this.player.animationClips);
        console.log("gun animation", this.gun.animationClips);

        this.devil.animationClips?.forEach((animationClip) => {
            if(!this.actions.devil[animationClip.name]) {
                this.actions.devil[animationClip.name] = this.mixer.devil.clipAction(animationClip)
            }
        })

        this.gun.animationClips?.forEach((animationClip) => {
            if(!this.actions.gun[animationClip.name]) {
                this.actions.gun[animationClip.name] = this.mixer.gun.clipAction(animationClip)
            }
        })

        this.player.animationClips?.forEach((animationClip) => {
            if(!this.actions.player[animationClip.name]) {
                this.actions.player[animationClip.name] = this.mixer.player.clipAction(animationClip)
            }
        })
    }

    playAnimation(animationName : AnimationsName) {
        const FADE_IN_DURATION = 0.3;
        const FADE_OUT_DURATION = 0.3;
        const {devil : devilAnimationName, gun : gunAnimationName, player : playerAnimationName} = ANIMATIONS[animationName]; 
        
        const nextAction : {
            devil : THREE.AnimationAction,
            gun: THREE.AnimationAction,
            player: THREE.AnimationAction
        }  = {
            devil : this.actions.devil[devilAnimationName],
            gun : this.actions.gun[gunAnimationName],
            player: this.actions.player[playerAnimationName]
        }


        nextAction.devil.reset();
        nextAction.devil.fadeIn(FADE_IN_DURATION);
        nextAction.devil.play();

        nextAction.gun.reset();
        nextAction.gun.fadeIn(FADE_IN_DURATION);
        nextAction.gun.play();

        nextAction.player.reset();
        nextAction.player.fadeIn(FADE_IN_DURATION);
        nextAction.player.play();

        if(this.currentAction) {
            this.currentAction.devil.fadeOut(FADE_OUT_DURATION);
            this.currentAction.gun.fadeOut(FADE_OUT_DURATION);
            this.currentAction.player.fadeOut(FADE_OUT_DURATION);
        }


        this.currentAction = nextAction;
    }

    update(delta : number) {
        this.mixer.devil.update(delta);
        this.mixer.gun.update(delta);
        this.mixer.player.update(delta);
    }

}


export default AnimationPlayer;