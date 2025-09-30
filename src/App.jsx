
import { Suspense } from 'react'
import './App.css'
import Bottles from './Components/Bottles/Bottles';

const bottleFetch = fetch('./bottle.json').then(response=>response.json());


function App() {
  

  return (
    <>
      <h3 className='text-center font-bold text-2xl mt-4'>Awesome water bottle project</h3>

      <Suspense fallback={'Loading..'}>
        <Bottles bottleFetch={bottleFetch}></Bottles>
      </Suspense>
    </>
  )
}

export default App
