// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'

// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <>
//     <App />
//   </>,
// )


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h2>Welcome to React Tasks!</h2>
    <p>Please select a task from its individual URL.</p>
  </StrictMode>
)