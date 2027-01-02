
import { useEffect, useState } from 'react'
import axios from 'axios'
import './PokemonEx.css'

export default function PokemonEx() {
    let [list,setList] = useState([])

    useEffect(()=>{
        let handleGet = async()=>{
            let res=await axios.get("https://pokeapi.co/api/v2/pokemon?limit=151")
            setList(res.data.results);
        }
        handleGet();
    },[])

    return (
        <div className="container">

            <h1 className="heading">⚡ Pokemon Gallery</h1>
            <p className="sub-heading">Explore the world of Pokemon!</p>

            <div className="pokemon-list">

                {list.map((item) => {
                    let id = item.url.split('/')[6]

                    let imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`

                    return (
                        <div className="pokemon-card" key={item.name}>

                            <div className="card-inner">

                                {/*Front*/}
                                <div className="card-front">

                                    <div className="card-top">
                                        <span>POKEMON</span>
                                        <span>✦ PREMIUM ✦</span>
                                    </div>

                                    <img
                                        src={imageUrl}
                                        alt={item.name}
                                    />

                                    <span className="pokemon-id">
                                        #{id}
                                    </span>

                                    <h3>{item.name}</h3>

                                </div>

                                {/*Back*/}
                                <div className="card-back">

                                    <div className="star">✦</div>

                                    <div className="pokemon-logo">
                                        ◉
                                    </div>

                                    <h2>POKÉMON</h2>

                                    <p className="collection">
                                        PREMIUM COLLECTION
                                    </p>

                                    <span className="card-number">
                                        #{id}
                                    </span>

                                    <div className="star">✦</div>

                                    <h3>{item.name}</h3>

                                </div>

                            </div>

                        </div>
                    )
                })}

            </div>
        </div>
    )
}
