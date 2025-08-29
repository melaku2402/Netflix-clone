import React, { useEffect, useRef, useState } from 'react'

import './TitleCards.css'
// import cards_data from '../../assets/cards/Cards_data'

import {Link} from "react-router-dom";

const TitleCards = ({title, category}) => {

  const [apiData,setApiData] = useState([])

  const cardsRef = useRef();

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NDA2MGIyYjFiNjM3ODA2Yzk5OGNkNmE1YjcwNTAwNiIsIm5iZiI6MTc1MzgyNzQzNS4wOSwic3ViIjoiNjg4OTQ4NmI3ZTQwOTZjYzhlYTFhMmI2Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.izXM_lGKMtjSV3JUf2px40lDsmskWYgEIYjnZjdqZgg",
  },
};



  const handleWheel = (event)=>{
  event.preventDefault();
  cardsRef.current.scrollLeft += event.deltaY;
  }
  useEffect(()=>{
    fetch(
      `https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results))
      .catch((err) => console.error(err));

    cardsRef.current.addEventListener('wheel',handleWheel)
  },[]);
  
  return (
    <div className="titleCard">
      <h2>{title?title:'Popular on Netflix'}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index)=>{
          //cards_data ->apiData
          return (
            //Div changed by Link  and add url
            <Link to={`/player/${card.id}`} className="card" key={index}>
              <img
                src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path}
                alt=""
              />
              {/* https://image.tmdb.org/t/p/original l */}
              {/* https://image.tmdb.org/t/p/w500/ */}
              <p>{card.original_title}</p>
            </Link> //name -> original_title
            //image -> backdrop_path
          );
        })}

      </div>
    </div>
  );
}

export default TitleCards