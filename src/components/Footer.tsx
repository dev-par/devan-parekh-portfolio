const Footer = () => {
  return (
    <footer className="section-padding py-6 border-t border-border">
      <div className="container-wide flex flex-col sm:flex-row items-center justify-center gap-4">
        <span className="text-body-sm text-muted-foreground">
          © {new Date().getFullYear()} <a href="https://www.linkedin.com/in/devanparekh/" className="text-primary hover:text-primary/80" target="_blank" rel="noopener noreferrer"> Devan Parekh</a>. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
