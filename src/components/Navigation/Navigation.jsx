import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  const location = useLocation();

  return (
    <nav className="navigation">
      <ul className="navigation__list">
        <li className="navigation__item">
          <Link 
            to="/" 
            className={`navigation__link ${location.pathname === '/' ? 'navigation__link_active' : ''}`}
          >
            Buscar
          </Link>
        </li>
        <li className="navigation__item">
          <Link 
            to="/about" 
            className={`navigation__link ${location.pathname === '/about' ? 'navigation__link_active' : ''}`}
          >
            Sobre
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
