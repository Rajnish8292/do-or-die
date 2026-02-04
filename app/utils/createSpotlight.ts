import game from "../game/game";
import { Vector3 } from "three";
import { SpotLight } from "three";
import { SpotLightHelper } from "three";
const createSpotlight = (self : game, position : Vector3) => {
    const spotLight = new SpotLight( 0xffffff );
    spotLight.intensity = 5;
    spotLight.angle = Math.PI / 6;
    spotLight.penumbra = 0.2;
    spotLight.decay = 2;
    spotLight.distance = 50;
    spotLight.position.copy(position) // 0, 1.75, 1
    spotLight.castShadow = true;
    spotLight.shadow.mapSize.width = 2048;
    spotLight.shadow.mapSize.height = 2048;
    spotLight.shadow.camera.near = 0.1;
    spotLight.shadow.camera.far = 100;
    spotLight.shadow.bias = -0.0005;
    spotLight.shadow.camera.fov = 30;
    spotLight.target.position.set(0, 0, 0);
    self.add(spotLight.target);
    self.add(spotLight);
    const spotLightHelper = new SpotLightHelper( spotLight );
    self.add( spotLightHelper );
    return spotLight;
}


export default createSpotlight;