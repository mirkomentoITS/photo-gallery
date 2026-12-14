import styles from './Thumbnail.module.css'


function Thumbnail ({ photo, isActive, onSelect }) {

  return (
    <div className={`${styles.thumbnail} ${isActive ? styles.active : ''}`}
      onClick={onSelect}>
      <img src={photo.src.landscape} alt={photo.alt}/>
    </div>
  )
}

export default Thumbnail