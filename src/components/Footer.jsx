function Footer({ author, indexNumber }) {
  return (
    <footer className="footer py-3 mt-auto">
      <div className="container">
        Projekt zaliczeniowy - {author} (nr indeksu: {indexNumber})
      </div>
    </footer>
  );
}

export default Footer;