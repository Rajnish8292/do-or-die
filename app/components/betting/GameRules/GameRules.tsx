import Indicator from "../../shared/Indicator/Indicator";
import styles from "./GameRules.module.css"
const GameRules = () => {
    return (
        <div className={styles.gameRulesContainer}>
            <div className={styles.row} style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
                <h3>Game Rules</h3>
                <span className={styles.underline}></span>
            </div>
            <div className={styles.row}>
                <Indicator />
            </div>
            <div className={styles.row}>
                <div className={styles.rulesText}>

                    DO OR DIE is a turn-based survival game where the player chooses how many bullets 1, 2, or 3 to load into a six-slot rotating chamber before the round starts. After selecting a bullet count and pressing START, the demon takes the first shot; if the chamber is empty, the turn shifts to the player. Both sides continue firing on their turns as the chamber rotates after every shot, repeating the cycle demon, then player until a bullet is fired. The character who gets hit immediately loses the round. If the demon is hit, the player wins and receives a payout based on the selected risk multiplier; if the player is hit, the bet is lost. All outcomes are generated using a Provably Fair system, ensuring every result is transparent, verifiable, and unaffected by previous rounds.
                </div>
            </div>
            <div className={styles.row}>
                <Indicator />
            </div>
        </div>
    )
}

export default GameRules;