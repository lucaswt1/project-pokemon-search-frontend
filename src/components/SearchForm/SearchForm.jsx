import { useState } from 'react';
import './SearchForm.css';

function SearchForm({ onSearch, isLoading }) {
  const [searchValue, setSearchValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchValue.trim() && !isLoading) {
      onSearch(searchValue.trim().toLowerCase());
    }
  };

  const handleInputChange = (e) => {
    setSearchValue(e.target.value);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-form__container">
        <h2 className="search-form__title">Encontre seu Pokémon!</h2>
        <p className="search-form__subtitle">
          Digite o nome ou número do Pokémon que você quer conhecer
        </p>
        <div className="search-form__input-container">
          <input
            type="text"
            className="search-form__input"
            placeholder="Ex: pikachu ou 25"
            value={searchValue}
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <button 
            type="submit" 
            className={`search-form__button ${isLoading ? 'search-form__button_disabled' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? 'Buscando...' : 'Buscar'}
          </button>
        </div>
      </div>
    </form>
  );
}

export default SearchForm;
