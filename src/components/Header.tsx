import { motion } from "framer-motion";

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="fixed top-0 left-0 right-0 z-40 section-padding py-6"
    >
      <nav className="container-wide flex items-center justify-between">
        <a
          href="/"
          className="text-body font-semibold text-foreground hover:text-primary transition-colors duration-300"
        >
          DP
        </a>
        <div className="flex items-center gap-8">
          {[
            { label: "Work", href: "#projects" },
            { label: "About", href: "#about" },
            { label: "Contact", href: "#contact" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-body-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  );
};

export default Header;
