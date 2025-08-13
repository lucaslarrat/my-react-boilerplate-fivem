import './styles/globals.css'

import React from 'react'
import ReactDOM from 'react-dom/client'
import { Providers } from './providers'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Providers>
      <div className="flex h-screen items-center justify-center bg-gray-900 p-3">
        <div className="flex flex-col items-center space-y-4">
          <h3 className="font-semibold text-white text-xl">React Bolerplate!</h3>
          <button className="flex w-fit items-center rounded-sm bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
            Click button
          </button>
        </div>
      </div>
    </Providers>
  </React.StrictMode>
)
