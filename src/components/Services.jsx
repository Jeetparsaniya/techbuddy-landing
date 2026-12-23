const services = [
  {
    icon: "fa-code",
    title: "Web development",
    text: "Websites and web apps that load fast and work on every screen.",
    stack: "React, Next.js",
  },
  {
    icon: "fa-mobile-screen",
    title: "App development",
    text: "Android and iOS apps made from one codebase.",
    stack: "Flutter",
  },
  {
    icon: "fa-pen-ruler",
    title: "UI/UX design",
    text: "Simple screens that people understand the first time.",
    stack: "Figma",
  },
  {
    icon: "fa-server",
    title: "API and backend",
    text: "Login, payments and data, all handled safely.",
    stack: "Node.js, .NET, MongoDB",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <h2>What we do</h2>
        <ul className="service-list">
          {services.map((s) => (
            <li key={s.title}>
              <i className={`fa-solid ${s.icon}`} aria-hidden="true"></i>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span>{s.stack}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}