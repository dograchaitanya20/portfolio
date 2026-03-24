import "./styles/Achievements.css";

const achievements = [
  {
    title: "Dean’s List (Top 10%)",
    description:
      "Recognized among the top 10% of students for outstanding academic performance and consistency."
  },
  {
    title: "100 Days LeetCode Challenge",
    description:
      "Successfully completed 100 days of consistent problem-solving, improving data structures and algorithms skills."
  },
  {
    title: "Research Paper Published",
    description:
      "Research paper accepted for publication, showcasing analytical and problem-solving abilities in the technical domain."
  }
];

const Achievements = () => {
  return (
    <section className="achievement-section" id="achievements">
      <h2>
        My <span>Achievements</span>
      </h2>
      <div className="achievement-container">
        {achievements.map((achievement, index) => (
          <div className="achievement-card" key={index}>
            <h3>{achievement.title}</h3>
            <p>{achievement.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
