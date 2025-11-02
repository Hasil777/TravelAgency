import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { ChakraProvider } from '@chakra-ui/react'
import { BrowserRouter } from 'react-router-dom'
import theme from './config/theme.js'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
   <ChakraProvider theme={theme}>
     <App />
  </ChakraProvider>
  </BrowserRouter>,
)
