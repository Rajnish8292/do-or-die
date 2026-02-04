import MenuButton from "../../ui/MenuButton/MenuButton"
import ShootButton from "../../ui/ShootButton/ShootButton"
import VolumeButton from "../../ui/VolumeButton/VolumeButton"
import styles from "./Controls.module.css"

const Controls = () => {
    return (
        <div className={styles.controlsContainer}>
            <div className={styles.controlItem} data-control="volume"><VolumeButton /></div>
            <div className={styles.controlItem} data-control="menu"><MenuButton /></div>
            <div className={styles.controlItem} data-control="shoot"><ShootButton /></div>
        </div>
    )
}

export default Controls