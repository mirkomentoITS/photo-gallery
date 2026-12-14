import styles from './Thumbnail.module.css'


function Thumbnail ({ photo }) {

  return (
    <div className={styles.thumbnail}>
      <img src={photo.src.landscape} alt={photo.alt}/>
    </div>
  )
}

export default Thumbnail