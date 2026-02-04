import styles from "./BulletButton.module.css"


const BulletButton = ({ onClick, children, active }: { onClick: () => void, children: React.ReactNode, active: boolean }) => {
  return (
    <button className={`${styles.bulletButton} ${active ? styles.active : ''}`} onClick={onClick}>
      {children}
    </button>
  )
}


export default BulletButton;