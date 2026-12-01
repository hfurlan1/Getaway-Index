// main.jsx: the entry point. It puts our App component inside the
// <div.id="root"> that is in index.html
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Find the root div and render (draw) App inside it
createRoot(document.getElementById('root')).render(<App />)