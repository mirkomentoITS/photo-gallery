import { useState, useEffect } from 'react';

import Sidebar from './components/sidebar/Sidebar'
import Image from './components/image/Image'
import Gallery from './components/gallery/Gallery'

import { loadPhotos } from './service/photos';



function App() {

  const [status, setStatus] = useState('idle');
  const [photos, setPhotos] = useState([])


  useEffect(() => {
    getPhotos();
  }, []);


  async function getPhotos() {
    setStatus("loading");
    try {
      const data = await loadPhotos();
      setPhotos(data)                  
      setTimeout(() => setStatus("success"), 500);
    } 
    catch {
      setStatus("error");          
    }
  }


  if (status === "loading") {
    return (
      <p className='text-loading'>
        Caricamento foto ...
      </p>
    );
  }


  if (status === "error") {
    return (
      <button className='btn-error' onClick={getPhotos}>
        RIPROVA
      </button>
    );
  }


  return (
    <div className='container'>
  
      <Sidebar/> 
      <Image/>
      <Gallery list={photos}/>

    </div>
  )
}

export default App
