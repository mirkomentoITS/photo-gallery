import Sidebar from './components/sidebar/Sidebar'
import Image from './components/image/Image'
import Thumbnail from './components/thumbnail/Thumbnail'
import Gallery from './components/gallery/Gallery'


function App() {

  return (
    <div className='layout'>
  
      <Sidebar/>  
      <Image/>
      <Gallery/>

    </div>
  )
}

export default App
