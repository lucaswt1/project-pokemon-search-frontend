import './PokemonStats.css';

function PokemonStats({ stats }) {
  const getStatName = (statName) => {
    const names = {
      'hp': 'HP',
      'attack': 'Ataque',
      'defense': 'Defesa',
      'special-attack': 'Atq. Esp.',
      'special-defense': 'Def. Esp.',
      'speed': 'Velocidade'
    };
    return names[statName] || statName;
  };

  const getStatColor = (statName) => {
    const colors = {
      'hp': '#FF5959',
      'attack': '#F5AC78',
      'defense': '#FAE078',
      'special-attack': '#9DB7F5',
      'special-defense': '#A7DB8D',
      'speed': '#FA92B2'
    };
    return colors[statName] || '#A8A878';
  };

  const maxStat = 255; // Valor máximo possível para stats

  return (
    <div className="pokemon-stats">
      <h3 className="pokemon-stats__title">Estatísticas</h3>
      <div className="pokemon-stats__list">
        {stats.map((statInfo, index) => (
          <div key={index} className="pokemon-stats__item">
            <div className="pokemon-stats__info">
              <span className="pokemon-stats__name">
                {getStatName(statInfo.stat.name)}
              </span>
              <span className="pokemon-stats__value">
                {statInfo.base_stat}
              </span>
            </div>
            <div className="pokemon-stats__bar-container">
              <div 
                className="pokemon-stats__bar"
                style={{ 
                  width: `${(statInfo.base_stat / maxStat) * 100}%`,
                  backgroundColor: getStatColor(statInfo.stat.name)
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PokemonStats;
