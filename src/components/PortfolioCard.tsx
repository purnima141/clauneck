import { FadeIn } from "@/components/FadeIn";
import { PortfolioItem } from "@/data/siteData";

interface PortfolioCardProps {
  project: PortfolioItem;
}

export function PortfolioCard({ project }: PortfolioCardProps) {
  return (
    <FadeIn as="article" className="portfolio-item">
      <div
        className="portfolio-image"
        style={{ background: project.gradient }}
      >
        <div className="portfolio-overlay">
          <span className="portfolio-category">{project.category}</span>
        </div>
      </div>
      <div className="portfolio-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="portfolio-meta">
          {project.tags.map((tag) => (
            <span key={tag} className="portfolio-tag">
              {tag}
            </span>
          ))}
        </div>
        <a
          href={project.url}
          className="portfolio-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Website →
        </a>
      </div>
    </FadeIn>
  );
}

