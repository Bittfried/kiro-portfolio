import Image from "next/image";
import PanelRail from "@/components/PanelRail";
import Reveal from "@/components/Reveal";
import { projects, type Project } from "@/lib/content";

export default function Projects() {
  return (
    <section className="section-panel" id="projects">
      <Reveal className="section-heading">
        <p className="eyebrow">Selected builds</p>
        <h2>Projects</h2>
        <p>
          Scroll through the work. The centered panel expands with context, while
          the nearby panels stay compact for quick scanning.
        </p>
      </Reveal>

      <PanelRail<Project>
        items={projects}
        railClassName="project-grid"
        cardClassName="project-card tilt-card"
        renderCard={(project) => (
          <>
            {project.logo ? (
              <div
                className="panel-media project-media seated-logo-media"
                role="img"
                aria-label="Seated app logo"
              >
                <Image
                  src={project.logo}
                  alt={`${project.title} logo`}
                  width={200}
                  height={120}
                  className="seated-logo-img"
                />
              </div>
            ) : (
              <div
                className="panel-media project-media"
                style={
                  {
                    "--panel-image": `url('${project.image}')`,
                  } as React.CSSProperties
                }
                role="img"
                aria-label={`${project.title} preview`}
              />
            )}
            <div className="project-topline card-detail">
              <span className="project-index">{project.index}</span>
              <span className="project-type">{project.type}</span>
            </div>
            <h3>{project.title}</h3>
            <p className="card-detail">{project.description}</p>
            <div className="tag-row card-detail">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </>
        )}
      />
    </section>
  );
}
