import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

class boat extends THREE.Object3D {
    loader: GLTFLoader;
    object: THREE.Object3D | null;
    isLoaded: boolean;
    mixer: THREE.AnimationMixer | null;

    constructor() {
        super();

        this.loader = new GLTFLoader();
        this.object = null;
        this.isLoaded = false;
        this.mixer = null;
        this.loadObject();
        this.position.set(0, 0.7, 0);
    }

    async loadObject() {
        const gltf = await this.loader.loadAsync(
            "/BoatGltf/Boat and bench.gltf"
        );

        this.object = gltf.scene;
        this.isLoaded = true;

        this.object.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
            }
        })

        this.add(this.object);
    }

    update(delta: number) {
        this.mixer?.update(delta);
    }
}

export default boat;
