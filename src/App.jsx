import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Recognition from './components/Recognition';
import Contact from './components/Contact';

export default function App() {
  return (
    <>
      <a href="#experiencia" className="skip">Pular para o conteúdo</a>
      <Header />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Recognition />
        <Contact />
      </main>
    </>
  );
}
