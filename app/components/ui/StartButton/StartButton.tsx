import styles from "./StartButton.module.css"
const StartButton = ({ onClick, children }: { onClick: () => void, children: React.ReactNode }) => {
    return (
        <button className={`${styles.startButton}`} onClick={onClick}>
            {children}
        </button>
    )
}


export default StartButton;