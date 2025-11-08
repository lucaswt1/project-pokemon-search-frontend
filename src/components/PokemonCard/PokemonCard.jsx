import { Link } from 'react-router-dom';
import PokemonTypes from '../PokemonTypes/PokemonTypes';
import './PokemonCard.css';

function PokemonCard({ pokemon, isMainPokemon = false }) {
  const pokemonName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
  const pokemonImage = pokemon.sprites.other['official-artwork'].front_default || 
                      pokemon.sprites.front_default;

  return (
    <div className={`pokemon-card ${isMainPokemon ? 'pokemon-card_main' : ''}`}>
      {isMainPokemon && (
        <div className="pokemon-card__badge">
          <span className="pokemon-card__badge-text">Buscado</span>
        </div>
      )}
      <Link to={`/pokemon/${pokemon.id}`} className="pokemon-card__link">
        <div className="pokemon-card__image-container">
          <img 
            src={pokemonImage}
            alt={pokemonName}
            className="pokemon-card__image"
          />
        </div>
        <div className="pokemon-card__content">
          <div className="pokemon-card__header">
            <h3 className="pokemon-card__name">{pokemonName}</h3>
            <span className="pokemon-card__id">#{pokemon.id.toString().padStart(3, '0')}</span>
          </div>
          <PokemonTypes types={pokemon.types} />
          <div className="pokemon-card__stats">
            <div className="pokemon-card__stat">
              <span className="pokemon-card__stat-label">Altura:</span>
              <span className="pokemon-card__stat-value">{(pokemon.height / 10).toFixed(1)}m</span>
            </div>
            <div className="pokemon-card__stat">
              <span className="pokemon-card__stat-label">Peso:</span>
              <span className="pokemon-card__stat-value">{(pokemon.weight / 10).toFixed(1)}kg</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default PokemonCard;
