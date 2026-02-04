"use client"
import * as THREE from "three";

import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import tunnel from "./models/tunnel";
import devil from "./models/devil";
import player from "./models/player";
import Torch from "./models/torch";
import boat from "./models/boat";
import gun from "./models/gun";

import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';


import Stats from "three/examples/jsm/libs/stats.module.js";
import { GUI } from 'dat.gui'


import shaderPass from "@/app/utils/shaderPass";
import AnimationPlayer from "@/app/utils/animationPlayer";
import { AnimationsName } from "@/app/constants/animations";
import Stage from "@/app/utils/stage";


interface GameContext {
  lookAt: THREE.Vector3
}

class game extends THREE.Scene {
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer | null;
  models: { tunnel: THREE.Object3D | null, player: THREE.Object3D | null, devil: THREE.Object3D | null, boat: THREE.Object3D | null, gun: THREE.Object3D | null, torch: THREE.Object3D | null };
  controls: OrbitControls;
  clock: THREE.Clock;
  composer: EffectComposer;
  renderPass: RenderPass;
  fog: THREE.FogExp2;
  gui: GUI;
  stats: Stats;
  stage: Stage;
  animationPlayer: AnimationPlayer | null;
  context: GameContext

  constructor() {
    super();

    // camera 
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.01, 2000);
    this.setUpCamera();

    // renderer
    this.renderer = new THREE.WebGLRenderer();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.body.appendChild(this.renderer.domElement);

    // clock
    this.clock = new THREE.Clock();

    // effect composer for post-processing
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this, this.camera);
    this.composer.addPass(this.renderPass);
    this.postProcessing();

    // add an output pass so the result is rendered to screen
    const outputPass = new OutputPass();
    this.composer.addPass(outputPass);

    //fog 
    this.fog = new THREE.FogExp2(0x000000, 0.04);

    // controller gui
    this.gui = new GUI();

    // STAGE
    this.stage = new Stage();
    this.add(this.stage);

    // STATS
    this.stats = new Stats();
    document.body.appendChild(this.stats.dom);
    this.stats.dom.style.top = "50%"

    // ANIMATION PLAYER
    this.animationPlayer = null;

    // CONTEXT : VALUE THAT WILL CHANGE WHILE GAME IS RUNNING
    this.context = {
      lookAt: new THREE.Vector3(0, 0.4 + 0.7, -1)
    } as GameContext;

    // SET UP MOUSE MOVE EVENT LISTENER
    // this.mouseInteraction();

    // ORBIT CONTROL
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;

    // LIGHTS
    this.setUpLights();

    // STORE 3D MODELS
    this.models = {
      tunnel: null,
      player: null,
      devil: null,
      boat: null,
      gun: null,
      torch: null
    };
    this.load3DModels();

    // START ANIMATION LOOP
    this.animate = this.animate.bind(this);
    this.renderer.setAnimationLoop(this.animate);
  }


  setUpCamera() {
    this.camera.position.set(0, 1 + 0.7, 0.75 + 10);
  }

  setUpLights() {

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.03); // 0.03 default
    this.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 0.5);
    pointLight.position.set(0, 1 + 0.7, 0);
    this.stage.add(pointLight);

  }

  load3DModels() {

    const models = this.models;
    models.tunnel = new tunnel();
    models.player = new player();
    models.devil = new devil();
    models.boat = new boat();
    models.gun = new gun();
    models.torch = new Torch();

    const tunnerModel = models.tunnel as tunnel,
      playerModel = models.player as player,
      devilModel = models.devil as devil,
      boatModel = models.boat as boat,
      gunModel = models.gun as gun,
      torchModel = models.torch as Torch;

    // only add models to the scene when all are loaded
    const checkModelsLoaded = setInterval(() => {
      if (
        tunnerModel?.isLoaded &&
        playerModel?.isLoaded &&
        devilModel?.isLoaded &&
        boatModel?.isLoaded &&
        gunModel?.isLoaded &&
        torchModel?.isLoaded
      ) {
        // INITIATE ANIMATION PLAYER WITH DEVIL, GUN AND PLAYER MODEL
        if (!this.animationPlayer) this.animationPlayer = new AnimationPlayer(devilModel, gunModel, playerModel);
        this.animationPlayer.playAnimation(AnimationsName.PLAYER_GUN_SHOOT_LOADED)

        // STOP THE CURRENT INTERVAL
        clearInterval(checkModelsLoaded);
        console.log("All models loaded");

        // add tunnel to the scene
        this.add(tunnerModel);

        // add boat, player, devil, gun to the stage
        this.stage.add(boatModel);
        this.stage.add(playerModel);
        this.stage.add(devilModel);
        this.stage.add(gunModel);


      }
    }, 1000);

  }

  postProcessing() {
    this.composer.addPass(shaderPass);
  }

  mouseInteraction() {
    // x -> [-Math.PI / 4, Math.PI / 4];
    // y -> [-Math.PI / 4, Math.PI / 4];

    const ROTATION_LIMIT = {
      x: [-Math.PI / 6, Math.PI / 6],
      y: [-Math.PI / 4, Math.PI / 4]
    }

    const mouseMoveHandler = (e: MouseEvent) => {
      const yAxis = new THREE.Vector3(0, 1, 0);
      const xAxis = new THREE.Vector3(1, 0, 0);

      const { innerHeight: height, innerWidth: width } = window;

      const normalizedX = e.clientX / width,
        normalizedY = e.clientY / height;

      const targetRotationX = ROTATION_LIMIT.x[0] + normalizedX * (ROTATION_LIMIT.x[1] - ROTATION_LIMIT.x[0]);
      const targetRotationY = ROTATION_LIMIT.y[0] + normalizedY * (ROTATION_LIMIT.y[1] - ROTATION_LIMIT.y[0]);

      const quaternionX = new THREE.Quaternion();
      quaternionX.setFromAxisAngle(yAxis, targetRotationX);

      const quaternionY = new THREE.Quaternion();
      quaternionX.setFromAxisAngle(xAxis, targetRotationY);

      this.context.lookAt.applyQuaternion(quaternionX);
    }
    window.addEventListener("mousemove", mouseMoveHandler);

    return {
      dispose: () => {
        window.removeEventListener("mousemove", mouseMoveHandler);
      }
    }
  }

  animate() {
    if (this.camera === null || this.renderer === null) return;

    const delta = this.clock.getDelta();

    // PLAY TORCH FLAME ANIMATION
    const tunnelModel = this.models.tunnel as tunnel;
    if (tunnelModel) {
      tunnelModel.update(delta);
    }

    // PLAY ANIMATION PLAYER
    this.animationPlayer?.update(delta);

    // MAKE BOAT MOVE FORWARD WITH CONSTANT SPEED
    this.stage.update(this.camera);

    this.controls.target.set(0, 0.4 + 0.7, this.camera.position.z - 1); // MAKE CAMERA LOOK TOWARD DEVIL

    this.stats.update();
    this.controls.update();

    this.composer.render(); // RENDER THE SCENE AFTER POST PROCESSING
  }

}

export default game;
