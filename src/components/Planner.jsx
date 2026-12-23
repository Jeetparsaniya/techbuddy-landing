import { useState } from "react";

const plans = {
  Website: { stack: "React, Next.js", design: 1, build: 2, launch: 1 },
  "Mobile app": { stack: "Flutter, Node.js", design: 2, build: 5, launch: 1 },
  "Web app": { stack: "React, Node.js, MongoDB", design: 2, build: 4, launch: 1 },
};

export default function Planner({ onUsePlan }) {
  const [type, setType] = useState("Website");
  const [hasDesign, setHasDesign] = useState(false);

  const plan = plans[type];
  const phases = [
    { name: "Design", weeks: hasDesign ? 0 : plan.design },
    { name: "Build", weeks: plan.build },
    { name: "Launch", weeks: plan.launch },
  ].filter((p) => p.weeks > 0);

  const total = phases.reduce((sum, p) => sum + p.weeks, 0);

  const sendPlan = () =>
  onUsePlan(
    `Hi, I need a ${type.toLowerCase()}. ` +
      (hasDesign ? "I already have a design. " : "I need design too. ") +
      `Your planner shows about ${total} weeks.`
  );

  return (
    <div className="planner">
      <h2>Plan your project</h2>

      <div className="tabs">
        {Object.keys(plans).map((name) => (
          <button key={name} aria-pressed={type === name} onClick={() => setType(name)}>
            {name}
          </button>
        ))}
      </div>

      <label className="check">
        <input
          type="checkbox"
          checked={hasDesign}
          onChange={(e) => setHasDesign(e.target.checked)}
        />
        I already have a design
      </label>

      <ul className="phases">
        {phases.map((p, i) => {
          const before = phases.slice(0, i).reduce((s, x) => s + x.weeks, 0);
          return (
            <li key={p.name}>
              <span>{p.name}</span>
              <div className="track">
                <div
                  className="bar"
                  style={{
                    marginLeft: `${(before / total) * 100}%`,
                    width: `${(p.weeks / total) * 100}%`,
                  }}
                />
              </div>
              <span>{p.weeks} wk</span>
            </li>
          );
        })}
      </ul>

      <p className="total">
        <strong>About {total} weeks</strong>
        <span>{plan.stack}</span>
      </p>
      <a href="#contact" className="btn" style={{ textAlign: "center" }} onClick={sendPlan}>
  Send us this plan
</a>
    </div>
  );
}