import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PostItApp } from './components/PostItApp'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='container m-5'>
      <PostItApp></PostItApp>
    </div>
  </StrictMode>,
)
