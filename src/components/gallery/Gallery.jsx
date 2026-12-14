import Thumbnail from '../thumbnail/Thumbnail'
import styles from './Gallery.module.css'


function Gallery ({ list }) {

  return (
    <div className={styles.gallery}>
      {list.map((photo) => (
        <Thumbnail 
          key={photo.id} 
          photo={photo}
        />
      ))}
    </div>
  )
}

export default Gallery