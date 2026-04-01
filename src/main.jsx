import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import emailjs from '@emailjs/browser';

emailjs.init('EYRBuerT3FtRBu4Oq');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);