import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PokemonTypes from '../PokemonTypes/PokemonTypes';
import PokemonStats from '../PokemonStats/PokemonStats';
import Preloader from '../Preloader/Preloader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import pokeApi from '../../utils/PokeApi';
import './PokemonDetails.css';

function PokemonDetails() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPokemon = async () => {
      setIsLoading(true);
      setError('');
      
      try {
        const pokemonData = await pokeApi.getPokemon(id);
        setPokemon(pokemonData);
      } catch (err) {
        setError('Pokémon não encontrado ou erro de conexão.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPokemon();
  }, [id]);

  const handleRetry = () => {
    setError('');
    setPokemon(null);
    setIsLoading(true);
    // Re-trigger useEffect
    window.location.reload();
  };

  if (isLoading) {
    return <Preloader />;
  }

  if (error) {
    return (
      <main className="pokemon-details">
        <div className="pokemon-details__container">
          <ErrorMessage message={error} onRetry={handleRetry} />
          <Link to="/" className="pokemon-details__back-button">
            ← Voltar à Busca
          </Link>
        </div>
      </main>
    );
  }

  if (!pokemon) {
    return null;
  }

  const pokemonName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
  const pokemonImage = pokemon.sprites.other['official-artwork'].front_default || 
                      pokemon.sprites.front_default;

  return (
    <main className="pokemon-details">
      <div className="pokemon-details__container">
        <Link to="/" className="pokemon-details__back-button">
          ← Voltar à Busca
        </Link>
        
        <div className="pokemon-details__content">
          <div className="pokemon-details__header">
            <div className="pokemon-details__image-container">
              <img 
                src={pokemonImage}
                alt={pokemonName}
                className="pokemon-details__image"
              />
            </div>
            <div className="pokemon-details__basic-info">
              <div className="pokemon-details__title-section">
                <h1 className="pokemon-details__name">{pokemonName}</h1>
                <span className="pokemon-details__id">
                  #{pokemon.id.toString().padStart(3, '0')}
                </span>
              </div>
              <PokemonTypes types={pokemon.types} />
            </div>
          </div>

          <div className="pokemon-details__info-grid">
            <div className="pokemon-details__physical-info">
              <h3 className="pokemon-details__section-title">Informações Físicas</h3>
              <div className="pokemon-details__physical-stats">
                <div className="pokemon-details__physical-stat">
                  <span className="pokemon-details__physical-label">Altura:</span>
                  <span className="pokemon-details__physical-value">
                    {(pokemon.height / 10).toFixed(1)}m
                  </span>
                </div>
                <div className="pokemon-details__physical-stat">
                  <span className="pokemon-details__physical-label">Peso:</span>
                  <span className="pokemon-details__physical-value">
                    {(pokemon.weight / 10).toFixed(1)}kg
                  </span>
                </div>
              </div>
            </div>

            <div className="pokemon-details__abilities">
              <h3 className="pokemon-details__section-title">Habilidades</h3>
              <div className="pokemon-details__abilities-list">
                {pokemon.abilities.map((abilityInfo, index) => (
                  <span 
                    key={index}
                    className={`pokemon-details__ability ${
                      abilityInfo.is_hidden ? 'pokemon-details__ability_hidden' : ''
                    }`}
                  >
                    {abilityInfo.ability.name.charAt(0).toUpperCase() + 
                     abilityInfo.ability.name.slice(1).replace('-', ' ')}
                    {abilityInfo.is_hidden && ' (Oculta)'}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <PokemonStats stats={pokemon.stats} />
        </div>
      </div>
    </main>
  );
}

export default PokemonDetails;
