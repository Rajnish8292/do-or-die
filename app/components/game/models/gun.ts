import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

class gun extends THREE.Object3D {
    name: string;
    loader: GLTFLoader;
    object: THREE.Object3D | null;
    isLoaded: boolean;
    mixer: THREE.AnimationMixer | null;
    animationClips: THREE.AnimationClip[] | null;

    constructor() {
        super();

        this.name = "gun";
        this.loader = new GLTFLoader();
        this.object = null;
        this.isLoaded = false;
        this.mixer = null;
        this.animationClips = null;

        // this.rotation.set(0, -Math.PI, 0);
        this.position.set(0 ,0.7 ,0 );



        this.loadObject();
    }

    async loadObject() {
        const gltf = await this.loader.loadAsync(
            "/Gun05/Gun05/Gun05.gltf"
        );

        this.object = gltf.scene;
        this.animationClips = gltf.animations;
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

export default gun;
