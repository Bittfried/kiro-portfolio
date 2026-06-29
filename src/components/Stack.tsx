import PanelRail from "@/components/PanelRail";
import Reveal from "@/components/Reveal";
import { skillGroups, type SkillGroup } from "@/lib/content";

export default function Stack() {
  return (
    <section className="section-panel" id="languages">
      <Reveal className="section-heading">
        <p className="eyebrow">Stack</p>
        <h2>Languages &amp; Tools</h2>
        <p>Programming languages, web basics, core concepts, and creative tools.</p>
      </Reveal>

      <PanelRail<SkillGroup>
        items={skillGroups}
        railClassName="skill-matrix"
        cardClassName="skill-group"
        renderCard={(group) => (
          <>
            <div
              className="panel-media skill-media"
              style={
                { "--panel-image": `url('${group.image}')` } as React.CSSProperties
              }
              role="img"
              aria-label={`${group.title} visual`}
            />
            <h3>{group.title}</h3>
            <div className="skill-cloud card-detail">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </>
        )}
      />
    </section>
  );
}
