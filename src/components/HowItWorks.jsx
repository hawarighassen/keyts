const STEPS = [
  {
    tag: "STEP 01",
    title: "Unbox & inventory",
    body: "Match each part to its slot in the printed parts map before touching a screwdriver.",
  },
  {
    tag: "STEP 02",
    title: "Assemble the frame",
    body: "Follow numbered build cards — no diagrams to decode, just one action per card.",
  },
  {
    tag: "STEP 03",
    title: "Wire & flash",
    body: "Plug sensors into labeled ports, then flash the starter program from the CircuitKit app.",
  },
  {
    tag: "STEP 04",
    title: "Code the behavior",
    body: "Edit real code (or blocks) to change how your build senses and reacts to the world.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section" id="how">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Process</span>
          <h2>From box to working robot in an afternoon.</h2>
        </div>

        <div className="steps">
          {STEPS.map((step) => (
            <div className="step" key={step.tag}>
              <div className="step-trace"></div>
              <span className="tag">{step.tag}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
