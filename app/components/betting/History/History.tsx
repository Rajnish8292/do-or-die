import styles from "./History.module.css"
import Indicator from "../../shared/Indicator/Indicator";
import RectangleButton from "../../shared/RectangleButton/RectangleButton";
const History = () => {
    return (
        <div className={styles.historyContainer}>
            <div className={styles.row} style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
                <h3>History</h3>
                <span className={styles.underline}></span>
            </div>
            <div className={styles.row}>
                <Indicator />
            </div>

            <div className={styles.historyData}>
                <div className={styles.historyItemRow}>
                    <RectangleButton onClick={() => { }} active={true}>Won 100</RectangleButton>
                    <RectangleButton onClick={() => { }} active={true}>Won 50</RectangleButton>
                    <RectangleButton onClick={() => { }} active={true}>Loss 100</RectangleButton>
                    <RectangleButton onClick={() => { }} active={true}>Won 40</RectangleButton>
                </div>
                <div className={styles.historyItemRow}>
                    <RectangleButton onClick={() => { }} active={true}>Won 100</RectangleButton>
                    <RectangleButton onClick={() => { }} active={true}>Won 50</RectangleButton>
                    <RectangleButton onClick={() => { }} active={true}>Loss 100</RectangleButton>
                </div>
                <div className={styles.historyItemRow}>
                    <RectangleButton onClick={() => { }} active={true}>Won 100</RectangleButton>
                    <RectangleButton onClick={() => { }} active={true}>Won 50</RectangleButton>
                    <RectangleButton onClick={() => { }} active={true}>Loss 100</RectangleButton>
                    <RectangleButton onClick={() => { }} active={true}>Won 40</RectangleButton>
                </div>
            </div>


            <div className={styles.row}>
                <Indicator />
            </div>
        </div>
    )
}

export default History;