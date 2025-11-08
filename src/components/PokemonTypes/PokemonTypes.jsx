import './PokemonTypes.css';

function PokemonTypes({ types }) {
  const getTypeColor = (type) => {
    const colors = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC'
    };
    return colors[type] || '#68A090';
  };

  return (
    <div className="pokemon-types">
      {types.map((typeInfo, index) => (
        <span 
          key={index}
          className="pokemon-types__type"
          style={{ backgroundColor: getTypeColor(typeInfo.type.name) }}
        >
          {typeInfo.type.name.charAt(0).toUpperCase() + typeInfo.type.name.slice(1)}
        </span>
      ))}
    </div>
  );
}

export default PokemonTypes;
