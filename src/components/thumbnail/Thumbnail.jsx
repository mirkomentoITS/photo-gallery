import styles from './Thumbnail.module.css'


function Thumbnail ({ photo }) {

  return (
    <div className={styles.image}>
      <img src={photo.src.medium}/>
    </div>
  )
}

export default Thumbnail