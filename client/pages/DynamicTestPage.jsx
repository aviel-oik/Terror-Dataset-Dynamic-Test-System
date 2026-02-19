import React from 'react'
import { Navigate } from 'react-router-dom'
import { DataContext } from '../context/DataProvider.jsx'

function DynamicTestPage() {
    const { data, setData } = React.useContext(DataContext)

    const navigate = Navigate();

    const goData = () => {
        navigate("/data")
    }

    const goNext = () => {
    }


  return (
    <section className="dynamic-test-page">
      <h1>Terror Data Qiz</h1>
      <article className='question'>
      </article>

      <article className='you-answer'>
      </article>

      <article className='correct-answer'>
      </article>

      <footer>
        <button onClick={() => {goData()}}>BAck to DataBase</button>
        <button onClick={() => {goNext()}}>Next Question</button>
      </footer>
    </section>
  )
}

export default DynamicTestPage