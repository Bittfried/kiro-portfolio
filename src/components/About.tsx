import PanelRail from "@/components/PanelRail";
import Reveal from "@/components/Reveal";
import { timeline, type TimelineItem } from "@/lib/content";

export default function About() {
  return (
    <section className="section-panel about-section" id="about">
      <Reveal className="about-copy">
        <p className="eyebrow">About</p>
        <h2>Building with security instincts and product sense.</h2>
        <p>
          I am a Bachelor of Science in Computer Science student at Saint Louis
          University Tuguegarao with experience in full-stack development, backend
          systems, and cybersecurity practice.
        </p>
        <p>
          My work combines structured problem solving, collaborative development,
          and a practical interest in systems that people can actually use.
        </p>
      </Reveal>

      <Reveal>
        <PanelRail<TimelineItem>
          items={timeline}
          railClassName="timeline"
          ariaLabel="Experience and education timeline"
          renderCard={(item) => (
            <>
              <div
                className="panel-media timeline-media"
                style={
                  { "--panel-image": `url('${item.image}')` } as React.CSSProperties
                }
                role="img"
                aria-label={item.title}
              />
              <span className="card-detail">{item.period}</span>
              <h3>{item.title}</h3>
              <p className="card-detail">{item.description}</p>
            </>
          )}
        />
      </Reveal>
    </section>
  );
}
