const Footer = () => {
  return (
    <footer className="section-padding py-6 border-t border-border">
      <div className="container-wide flex flex-col sm:flex-row items-center justify-center gap-4">
        <span className="text-body-sm text-muted-foreground">
          © {new Date().getFullYear()} <a href="https://www.linkedin.com/in/devanparekh/" className="text-primary underline hover:text-primary/80"> Devan Parekh</a>. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
