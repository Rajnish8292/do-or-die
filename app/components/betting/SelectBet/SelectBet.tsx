import BulletButton from "../../shared/BulletButton/BulletButton";
import RectangleButton from "../../shared/RectangleButton/RectangleButton";
import StartButton from "../../ui/StartButton/StartButton";
import styles from "./SelectBet.module.css"
import { useMainGameContext } from "@/app/context/mainGameContext/mainGameContext";
const SelectBet = () => {
    const { bullets, setBullets } = useMainGameContext();
    return <div className={styles.selectBetContainer}>
        <div className={styles.flexContainer}>
            <h1>Select Your Bet</h1>
        </div>
        <div className={styles.flexContainer}>
            <BulletButton onClick={() => { setBullets(1) }} active={bullets === 1}>1 Bullet</BulletButton>
            <BulletButton onClick={() => { setBullets(2) }} active={bullets === 2}>2 Bullet</BulletButton>
            <BulletButton onClick={() => { setBullets(3) }} active={bullets === 3}>3 Bullet</BulletButton>
        </div>

        <div className={styles.flexContainer}>
            <RectangleButton onClick={() => { }} active={true}>Amount</RectangleButton>
            <RectangleButton onClick={() => { }} active={false}>Payout</RectangleButton>
        </div>

        <div className={styles.flexContainer}>
            <StartButton onClick={() => { }} >Start Game</StartButton>
        </div>


    </div>
}

export default SelectBet;