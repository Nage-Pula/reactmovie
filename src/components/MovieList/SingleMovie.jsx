import React from 'react'
import { useParams } from 'react-router-dom'

const SingleMovie = ({movie}) => {
    const { movieid } = useParams();
  return (
    <h2>
      <p>Single Movie - {movieid}</p>
    </h2>
  )
}

export default SingleMovie
