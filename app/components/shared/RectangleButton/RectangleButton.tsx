import styles from "./RectangleButton.module.css"
const RectangleButton = ({ onClick, children, active }: { onClick: () => void, children: React.ReactNode, active: boolean }) => {
    return (
        <button className={`${styles.rectangleButton} ${active ? styles.active : ''}`} onClick={onClick}>
            {children}
        </button>
    )
}


export default RectangleButton;