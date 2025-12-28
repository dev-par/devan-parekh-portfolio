const Footer = () => {
  return (
    <footer className="section-padding py-12 border-t border-border">
      <div className="container-wide flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-body-sm text-muted-foreground">
          © {new Date().getFullYear()} Devan Parekh
        </span>
        <span className="text-body-sm text-text-tertiary">
          Built with intention
        </span>
      </div>
    </footer>
  );
};

export default Footer;
