import Image from "next/image";
import PanelRail from "@/components/PanelRail";
import Reveal from "@/components/Reveal";
import { achievements, type Achievement } from "@/lib/content";

export default function Achievements() {
  return (
    <section className="section-panel" id="achievements">
      <Reveal className="section-heading">
        <p className="eyebrow">Proof points</p>
        <h2>Achievements</h2>
        <p>Milestones from competitions, leadership, and technical training.</p>
      </Reveal>

      <PanelRail<Achievement>
        items={achievements}
        railClassName="achievement-list"
        renderCard={(item) => (
          <>
            <div
              className="panel-media achievement-media logo-media"
              role="img"
              aria-label={item.alt}
            >
              <Image src={item.logo} alt={item.alt} width={160} height={90} />
            </div>
            <span className="year card-detail">{item.year}</span>
            <h3>{item.title}</h3>
            <p className="card-detail">{item.description}</p>
          </>
        )}
      />
    </section>
  );
}
