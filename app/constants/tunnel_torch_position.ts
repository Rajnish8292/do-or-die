import { Vector3 } from "three"

//TORCH POSITION IN EACH TUNNEL PART ADDED IN A PATTERN OF LEFT,RIGHT,LEFT,RIGHT ..... AND SO ON
const TUNNEL_TORCH_POSITION : Record<string, Vector3[]> = {
    "tunnel0" : [
        new Vector3(-4.06,0,-1.5), new Vector3(4.06,0,-1.5), 
        new Vector3(-4.06,11,-1.5), new Vector3(4.06,11,-1.5) , 
        new Vector3(-4.06,-11,-1.5), new Vector3(4.06,-11,-1.5), 
    ],
    "tunnel1" : [
        new Vector3(-4.06,0,-1.5), new Vector3(4.06,0,-1.5),  
        new Vector3(-4.06,11,-1.5), new Vector3(4.0611,-1.5) , 
        new Vector3(-4.06,11,-1.5), new Vector3(4.0611,-1.5), 
    ],
    "tunnel2" : [
        new Vector3(-4.06,0,-1.5), new Vector3(4.06,0,-1.5), 
        new Vector3(-4.06,11,-1.5), new Vector3(4.0611,-1.5) , 
        new Vector3(-4.06,11,-1.5), new Vector3(4.0611,-1.5), 
    ],
}

export default TUNNEL_TORCH_POSITION;