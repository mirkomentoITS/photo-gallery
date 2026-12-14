import styles from './Image.module.css'


function Image ({ activePhoto }) {

  if (!activePhoto) return null;

  return (
    <img className={styles.image}
      src={activePhoto.src.landscape}
      alt={activePhoto.alt}>
    </img>
  )
}

export default Image