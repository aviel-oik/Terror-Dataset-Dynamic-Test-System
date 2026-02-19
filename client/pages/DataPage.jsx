import React from 'react'
import { useState } from 'react'
import { DataContext } from '../context/DataProvider.jsx'

function DataPage() {

  const { data, setData } = React.useContext(DataContext)

  return (
    <section className="data-page">
        <h1>Terror Data System</h1>
        <section className="search">
            <input type="text" placeholder="Search..." />
            <input type="text" placeholder="Year < ..." />         
            <input type="text" placeholder="Year > ..." />
            <button>Search</button>
        </section>
        <section className="data-table">
            <table>
                <thead>
                    <tr>
                        <th>event id</th>
                        <th>year</th>
                        <th>country</th>
                        <th>city</th>
                        <th>attack type</th>
                    </tr>
                </thead>
                <tbody>
                    {data && data.data.map((row, index) => (
                        <tr key={index}>
                            <td>{row.eventid}</td>
                            <td>{row.iyear}</td>
                            <td>{row.country_txt}</td>
                            <td>{row.city}</td>
                            <td>{row.attacktype1_txt}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    </section>
  )
}

export default DataPage