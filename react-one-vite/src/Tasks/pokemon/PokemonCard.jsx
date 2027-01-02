
export default function PokemonCard({ id, name, imageUrl }) {

    return (
        <div className="pokemon-card">
            <div className="card-inner">
                {/* Front */}
                <div className="card-front">
                    <div className="card-top">
                        <span>POKEMON</span>
                        <span>✦ PREMIUM ✦</span>
                    </div>
                    <img src={imageUrl} alt={name}/>
                    <span className="pokemon-id">#{id}</span>
                    <h3>{name}</h3>
                </div>
                {/* Back */}
                <div className="card-back">
                    <div className="star">✦</div>
                    <div className="pokemon-logo"> ◉ </div>
                    <h2>POKÉMON</h2>
                    <p className="collection">PREMIUM COLLECTION</p>
                    <span className="card-number">#{id}</span>
                    <div className="star">✦</div>
                    <h3>{name}</h3>
                </div>
            </div>
        </div>
    )
}
