export default function Footer({ scrollTo }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>&copy; {new Date().getFullYear()} Luis Ciaramicoli. Feito em Tupã, SP.</p>
        <a href="#topo" className="to-top" onClick={(e) => { e.preventDefault(); scrollTo('topo'); }}>Voltar ao topo</a>
      </div>
    </footer>
  );
}
