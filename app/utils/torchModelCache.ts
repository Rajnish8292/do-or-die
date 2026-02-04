import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";

let torchModel: Promise<GLTF> | null = null;

export function getTorchModel() {
      if (!torchModel) {
    const loader = new GLTFLoader();
    torchModel = loader.loadAsync("/torch.glb");
  }
  return torchModel;
}
   