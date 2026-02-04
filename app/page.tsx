"use client"

import { useEffect } from "react";
import * as THREE from 'three';
// import game from "./game/game";
import game from "./components/game/game";
import SelectBet from "./components/betting/SelectBet/SelectBet";
import GameRules from "./components/betting/GameRules/GameRules";
import History from "./components/betting/History/History";
import Controls from "./components/betting/Controls/Controls";


export default function Home() {
  useEffect(() => {
    const gameScene = new game();
  }, [])
  return (
    <>
      {/* <History /> */}
      {/* <SelectBet /> */}
      {/* <GameRules /> */}
      <Controls />
    </>
  );
}
