import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <p className="footer__text">
          © 2025 PokéSearch - Projeto Final TripleTen
        </p>
        <p className="footer__text">
          Dados fornecidos por{" "}
          <a
            href="https://pokeapi.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
          >
            PokéAPI
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
