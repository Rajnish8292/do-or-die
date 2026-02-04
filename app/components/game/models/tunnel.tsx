import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import Torch from "./torch";
import TUNNEL_TORCH_POSITION from "@/app/constants/tunnel_torch_position";


// there are three parts of tunnel model in Tunnels01.glb
class tunnelPart extends THREE.Group {
    name: string;
    constructor(name: string) {
        super();
        this.name = name;
    }
}



class tunnel extends THREE.Object3D {
    loader: GLTFLoader;
    object: THREE.Object3D | null;
    isLoaded: boolean;
    mixer: THREE.AnimationMixer | null;
    tunnelParts: tunnelPart[];
    torches: Torch[];

    constructor() {
        super();

        this.loader = new GLTFLoader();
        this.object = null;
        this.isLoaded = false;
        this.mixer = null;
        this.tunnelParts = [];
        this.torches = [];

        this.loadObject();
    }

    async loadObject() {
        const gltf = await this.loader.loadAsync(
            "/Tunnels01.glb"
        );

        this.object = gltf.scene;
        this.isLoaded = true;

        // separate tunnel parts
        const children = [...this.object.children];
        children.forEach((child, index) => {
            const part = new tunnelPart(`tunnel${index}`);

            // COPY POSITION, ROTATION AND SCALE FROM CHILD TO PARENT
            part.position.copy(child.position);
            part.rotation.copy(child.rotation);
            part.scale.copy(child.scale);

            // RESET CHILD POSITION, ROTATION AND SCALE
            child.position.set(0,0,0);
            child.rotation.set(0,0,0);
            child.scale.set(1,1,1);

            this.object?.add(part);
            part.add(child);

            // add torches to tunnel
            TUNNEL_TORCH_POSITION[part.name].forEach((pos, index) => {
                const torch = new Torch();
                const localPos = pos.clone();

                if((index+1) % 2 == 0) torch.rotateZ(Math.PI); // ROTATE TORCH IF INDEX + 1 IS EVEN (MEANS IF TORCH IS ON RIGHT SIDE)

                torch.position.copy(localPos);
                part.add(torch);

                this.torches.push(torch);
            });

            this.tunnelParts.push(part);
            });

        this.add(this.object);
    }

    update(delta: number) {
        this.torches.forEach((torch) => {
            torch.update(delta);
        });
    }
}

export default tunnel;
