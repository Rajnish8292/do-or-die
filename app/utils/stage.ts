import * as THREE from "three";

class Stage extends THREE.Group {
    progress : number;
    path : THREE.CatmullRomCurve3
  constructor() {
    super();
    this.position.z = 10;
    this.progress = 0;

    this.path = new THREE.CatmullRomCurve3([
        // FIRST TUNNEL
        new THREE.Vector3(0, 4.5, 5), 
        new THREE.Vector3(0 , 4.5, -12.5),
        // // SECOND TUNNEL
        // new THREE.Vector3(1 , 4.5, -15 - 15),
        // new THREE.Vector3(7.5 , 4.5, -15 - 15 - 15),
        // // THIRD TUNNEL
        // new THREE.Vector3(7.5 + 3.5 , 4.5, -15 - 15 - 15 - 15),
        // new THREE.Vector3(7.5 + 4.5 , 4.5, -15 - 15 - 15 - 15 - 15),
    ])

    // VISUALIZE PATH
    const pathPoints = this.path.getPoints(50);
    const geometry = new THREE.BufferGeometry().setFromPoints(pathPoints);
    const material = new THREE.LineBasicMaterial({color: 0x00ff00});
    material.linewidth = 2;
    const line = new THREE.Line(geometry, material);
    this.add(line);
  }

  update(camera : THREE.PerspectiveCamera) {
    if(this.progress >= 1) this.progress = 0;
    const currentPoint = this.path.getPointAt(this.progress);
    this.position.z = currentPoint.z;
    camera.position.z = currentPoint.z + 0.25;
    this.progress += 0.0001;

  }
}

export default Stage;