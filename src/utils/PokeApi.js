class PokeApi {
  constructor() {
    this._baseUrl = 'https://pokeapi.co/api/v2';
  }

  _checkResponse(res) {
    if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Erro: ${res.status}`);
  }

  // Buscar Pokémon por nome ou ID
  getPokemon(nameOrId) {
    return fetch(`${this._baseUrl}/pokemon/${nameOrId.toLowerCase()}`)
      .then(this._checkResponse)
      .catch((error) => {
        throw new Error('Pokémon não encontrado ou erro de conexão');
      });
  }

  // Buscar espécie do Pokémon (para descrição em português)
  getPokemonSpecies(id) {
    return fetch(`${this._baseUrl}/pokemon-species/${id}`)
      .then(this._checkResponse)
      .catch((error) => {
        throw new Error('Erro ao buscar informações da espécie');
      });
  }

  // Buscar informações do tipo
  getPokemonType(typeUrl) {
    return fetch(typeUrl)
      .then(this._checkResponse)
      .catch((error) => {
        throw new Error('Erro ao buscar informações do tipo');
      });
  }
}

const pokeApi = new PokeApi();
export default pokeApi;
