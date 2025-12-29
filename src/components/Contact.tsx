import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="section-padding py-10 scroll-mt-[80px]">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-caption uppercase tracking-widest text-muted-foreground mb-4 block">
            Let's Connect
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-6">
            Get in Touch
          </h2>
          <p className="text-body-lg text-text-secondary max-w-md mx-auto mb-12">
            Feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="mailto:devan.m.parekh@gmail.com"
            className="group px-8 py-4 bg-foreground text-background rounded-xl font-medium text-body hover:bg-primary transition-colors duration-300 flex items-center gap-3"
          >
            <span>devan.m.parekh@gmail.com</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center gap-8 mt-16"
        >
          {[
            { name: "LinkedIn", href: "https://www.linkedin.com/in/devanparekh/" },
            { name: "GitHub", href: "https://github.com/dev-par" }
          ].map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-body-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
