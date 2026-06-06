// Footer.jsx — simple footer rendered on every page.
function Footer() {
  const year = new Date().getFullYear(); // keeps the copyright year current

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {year} Mirien Agwu — Built with React.</span>
        <span>Toronto, Canada</span>
      </div>
    </footer>
  );
}

export default Footer;
