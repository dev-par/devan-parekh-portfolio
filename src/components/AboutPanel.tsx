interface AboutPanelProps {
  paragraphs: string[];
  resume: string;
}

const AboutPanel = ({ paragraphs, resume }: AboutPanelProps) => (
  <div className="mb-8 pt-2">
    <div className="space-y-4 text-xl leading-relaxed text-secondary md:text-2xl">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p>
        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          className="text-tertiary underline decoration-dotted underline-offset-4 transition-colors duration-150 hover:text-secondary"
        >
          Resume ↗
        </a>
      </p>
    </div>
  </div>
);

export default AboutPanel;
