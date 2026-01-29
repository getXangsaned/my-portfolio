import { whatIDoItems } from "@/app/data/whatIDoData";

export default function WhatIDoSection() {
  return (
    <section id="what-i-do" className="section section-light">
      <h2 className="section-title">What I Do</h2>

      <div className="section-grid">
        {whatIDoItems.map((item, idx) => (
          <div
            key={idx}
            className="card card-hover"
            style={{
              backgroundColor: item.bgColor || "#1f1f1f",
              borderColor: item.borderColor || "#ffffff",
              borderWidth: "1px",
              color: item.textColor || "#ffffff",
            }}
          >
            <h3 className="card-title">{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
