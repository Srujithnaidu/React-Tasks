import React from 'react'

export default function MovieEx(movie) {
  return (
    <div className="card" >
        <h1 className="number">{movie.index}</h1>
        <img src={movie.url} alt={movie.name} />
    </div>

  )
} 
