import { useState } from "react";
import SearchForm from "../SearchForm/SearchForm";
import PokemonCard from "../PokemonCard/PokemonCard";
import Preloader from "../Preloader/Preloader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import pokeApi from "../../utils/PokeApi";
import "./Main.css";

function Main() {
  const [pokemon, setPokemon] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [pokemonSet, setPokemonSet] = useState([]);
  const [displayedCount, setDisplayedCount] = useState(3);

  const handleSearch = async (searchTerm) => {
    setIsLoading(true);
    setError("");
    setPokemon(null);
    setPokemonSet([]);
    setDisplayedCount(3);
    setHasSearched(true);

    try {
      const pokemonData = await pokeApi.getPokemon(searchTerm);
      setPokemon(pokemonData);

      // Buscar Pokémon anterior, atual e próximos (total de 6 para poder mostrar mais)
      const pokemonId = pokemonData.id;
      const allIds = [
        pokemonId - 1, // Anterior (esquerda)
        pokemonId, // Atual (centro)
        pokemonId + 1, // Próximo (direita)
        pokemonId + 2, // Para "mostrar mais"
        pokemonId + 3, // Para "mostrar mais"
        pokemonId + 4, // Para "mostrar mais"
      ].filter((id) => id >= 1 && id <= 1010); // Limites da PokéAPI

      const pokemonPromises = allIds.map((id) =>
        pokeApi.getPokemon(id.toString()).catch(() => null)
      );

      const pokemonResults = await Promise.all(pokemonPromises);
      const validPokemon = pokemonResults.filter((p) => p !== null);

      // Ordenar por ID para garantir a ordem correta
      validPokemon.sort((a, b) => a.id - b.id);
      setPokemonSet(validPokemon);
    } catch (err) {
      setError(
        "Pokémon não encontrado ou erro de conexão. Verifique o nome/número e tente novamente."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    setError("");
    setHasSearched(false);
    setPokemon(null);
    setPokemonSet([]);
    setDisplayedCount(3);
  };

  const handleShowMore = () => {
    setDisplayedCount((prev) => Math.min(prev + 3, pokemonSet.length));
  };

  return (
    <main className="main">
      <SearchForm onSearch={handleSearch} isLoading={isLoading} />

      <section className="main__results">
        {isLoading && <Preloader />}

        {error && <ErrorMessage message={error} onRetry={handleRetry} />}

        {pokemon && pokemonSet.length > 0 && !isLoading && !error && (
          <div className="main__pokemon-container">
            <div className="main__results-grid">
              {pokemonSet.slice(0, displayedCount).map((poke) => (
                <PokemonCard
                  key={poke.id}
                  pokemon={poke}
                  isMainPokemon={poke.id === pokemon.id}
                />
              ))}
            </div>
            <p className="main__hint">
              Clique nos cards para ver mais detalhes!
            </p>
            {pokemonSet.length > displayedCount && (
              <button
                className="main__show-more-button"
                onClick={handleShowMore}
                type="button"
              >
                Mostrar mais
              </button>
            )}
          </div>
        )}

        {!pokemon && !isLoading && !error && hasSearched && (
          <div className="main__no-results">
            <p className="main__no-results-text">
              Nenhum Pokémon encontrado. Tente outro nome ou número.
            </p>
          </div>
        )}

        {!hasSearched && !isLoading && (
          <div className="main__welcome">
            <div className="main__welcome-container">
              <h2 className="main__welcome-title">Bem-vindo ao PokéSearch!</h2>
              <p className="main__welcome-text">
                Use o campo de busca acima para encontrar informações sobre
                qualquer Pokémon. Você pode buscar por nome (ex: "pikachu") ou
                número na Pokédex (ex: "25").
              </p>
              <div className="main__examples">
                <h3 className="main__examples-title">Exemplos populares:</h3>
                <div className="main__examples-list">
                  <button
                    className="main__example-button"
                    onClick={() => handleSearch("pikachu")}
                  >
                    Pikachu
                  </button>
                  <button
                    className="main__example-button"
                    onClick={() => handleSearch("charizard")}
                  >
                    Charizard
                  </button>
                  <button
                    className="main__example-button"
                    onClick={() => handleSearch("mewtwo")}
                  >
                    Mewtwo
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default Main;
