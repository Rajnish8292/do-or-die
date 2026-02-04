
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { getTorchModel } from "@/app/utils/torchModelCache";
import { get } from "http";
import { SkeletonUtils } from "three/examples/jsm/Addons.js";
class Torch extends THREE.Object3D {
    loader: GLTFLoader;
    object: THREE.Object3D | null;
    isLoaded: boolean;
    mixer: THREE.AnimationMixer | null;
    light: THREE.PointLight | null;

    constructor() {
        super();

        this.loader = new GLTFLoader();
        this.object = null;
        this.isLoaded = false;
        this.mixer = null;
        this.light = new THREE.PointLight(0xffffff, 1.5, 3);
        this.light.position.set(0.6, 0.8, 0);
        this.light.decay = 4;
        this.add(this.light);

        this.position.set(0, 0.8, 0);
        this.scale.set(1, 0.3, 1);

        this.loadObject();
    }

    async loadObject() {

        const loadModel = await getTorchModel();
        const gltf = SkeletonUtils.clone(loadModel.scene) as THREE.Object3D;



        this.object = gltf;
        this.isLoaded = true;
        this.object.rotateX(-Math.PI / 2);

        this.object.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
            }
        })

        this.add(this.object);

        //  Animations
        if (loadModel.animations.length > 0) {
            this.mixer = new THREE.AnimationMixer(this.object);
            const clip = loadModel.animations[0];
            const action = this.mixer.clipAction(clip);
            action.play();
        }
    }

    update(delta: number) {
        this.mixer?.update(delta);
    }
}

export default Torch;
