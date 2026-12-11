function Skills() {
  const skillList = ["HTML5", "CSS3", "JavaScript", "React.js", "Redux Toolkit", "Git & GitHub"];
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skillList.map((skill, index) => (
          <span key={index} className="skill-badge">{skill}</span>
        ))}
      </div>
    </section>
  );
}
export default Skills;