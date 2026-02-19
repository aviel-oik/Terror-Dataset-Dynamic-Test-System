import { useState } from 'react'
import './App.css'
import DataPage from "../pages/DataPage.jsx"
import DynamicTestPage from "../pages/DynamicTestPage.jsx"
import { Routes, Route } from "react-router-dom";
import { DataProvider } from '../context/DataProvider.jsx'; 

function App() {

  return (
    <DataProvider>
        <section className="App">
          <Routes>
            <Route path="/" element={<DynamicTestPage />} />
            <Route path="/data" element={<DataPage />} />
          </Routes>
        </section>
    </DataProvider>
  )
}

export default App
