import "./About.css";

function About() {
  return (
    <section className="about">
      <div className="about__container">
        <h2 className="about__title">Sobre o Projeto</h2>
        <div className="about__content">
          <p className="about__text">
            Este é o projeto final do bootcamp de Desenvolvimento Web da
            TripleTen. O PokéSearch é uma aplicação React que permite buscar
            informações detalhadas sobre Pokémon usando a PokéAPI.
          </p>
          <p className="about__text">Funcionalidades principais:</p>
          <ul className="about__list">
            <li className="about__list-item">
              Busca por nome ou ID do Pokémon
            </li>
            <li className="about__list-item">
              Visualização de estatísticas detalhadas
            </li>
            <li className="about__list-item">
              Informações sobre tipos e habilidades
            </li>
            <li className="about__list-item">
              Design responsivo inspirado nos jogos
            </li>
          </ul>
          <p className="about__text">
            Desenvolvido como parte do programa de formação em desenvolvimento
            web full-stack da TripleTen.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
