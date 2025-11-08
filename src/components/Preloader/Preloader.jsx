import './Preloader.css';

function Preloader() {
  return (
    <div className="preloader">
      <div className="preloader__container">
        <div className="preloader__pokeball">
          <div className="preloader__pokeball-top"></div>
          <div className="preloader__pokeball-bottom"></div>
          <div className="preloader__pokeball-center"></div>
        </div>
        <p className="preloader__text">Procurando Pokémon...</p>
      </div>
    </div>
  );
}

export default Preloader;
