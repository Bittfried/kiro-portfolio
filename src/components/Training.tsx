import Image from "next/image";
import PanelRail from "@/components/PanelRail";
import Reveal from "@/components/Reveal";
import { trainings, type Training as TrainingItem } from "@/lib/content";

export default function Training() {
  return (
    <section className="section-panel training-section" id="training">
      <Reveal className="section-heading">
        <p className="eyebrow">Learning log</p>
        <h2>Seminars &amp; Training</h2>
      </Reveal>

      <PanelRail<TrainingItem>
        items={trainings}
        railClassName="training-grid"
        renderCard={(item) => (
          <>
            <div
              className={`panel-media training-media logo-media ${
                item.multi ? "multi-logo-media" : ""
              }`.trim()}
              role="img"
              aria-label={item.logos.map((l) => l.alt).join(", ")}
            >
              {item.logos.map((logo) => (
                <Image
                  key={logo.src}
                  src={logo.src}
                  alt={logo.alt}
                  width={86}
                  height={56}
                />
              ))}
            </div>
            <span className="card-detail">{item.year}</span>
            <h3>{item.title}</h3>
            <p className="card-detail">{item.description}</p>
          </>
        )}
      />
    </section>
  );
}
