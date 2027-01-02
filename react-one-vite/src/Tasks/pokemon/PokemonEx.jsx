
import { useEffect, useState } from 'react'
import axios from 'axios'
import PokemonCard from './PokemonCard'
import './PokemonEx.css'

export default function PokemonEx() {

    let [list, setList] = useState([])
    let [loading, setLoading] = useState(true)
    let [error, setError] = useState(false)

    useEffect(() => {
        let handleGet = async () => {
            try {
                let res = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=151")
                setList(res.data.results)
            }
            catch (err) {
                setError(true)
            }
            finally {
                setLoading(false)
            }
        }
        handleGet();
    }, [])

    return (
        <div className="container">
            <h1 className="heading">⚡ Pokemon Gallery</h1>
            <p className="sub-heading">Explore the world of Pokemon!</p>
            {loading && <h2>Loading Pokemon...</h2>}
            {error && <h2>Something went wrong! Please try again.</h2>}
            {!loading && !error && (
                <div className="pokemon-list">
                    {list.map((item) => {
                        let id = item.url.split('/')[6]
                        let imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
                        return (
                            <PokemonCard
                                key={item.name}
                                id={id}
                                name={item.name}
                                imageUrl={imageUrl}
                            />
                        )
                    })}
                </div>
            )}
        </div>
    )
}
