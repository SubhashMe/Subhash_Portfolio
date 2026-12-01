export default function SkillGroup({ category, items }) {
  return (
    <div className="skill-card">
      <h3 className="skill-card-title">{category}</h3>
      <div className="tag-list">
        {items.map((item) => (
          <span key={item} className="tag">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
