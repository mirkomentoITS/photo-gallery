import Thumbnail from '../thumbnail/Thumbnail'
import styles from './Gallery.module.css'


function Gallery ({ list, activePhoto, setActivePhoto }) {

  return (
    <div className={styles.gallery}>
      {list.map((photo) => (
        <Thumbnail 
          key={photo.id} 
          photo={photo}
          isActive={activePhoto?.id === photo.id}
          onSelect={() => setActivePhoto(photo)}
        />
      ))}
    </div>
  )
}

export default Gallery