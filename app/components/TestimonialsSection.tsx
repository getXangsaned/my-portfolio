export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section section-divider">
      <h2 className="section-title">Client Feedback</h2>

      <div className="max-w-6xl mx-auto">
        <div className="section-grid">
          <div className="card card-hover card-dark">
            <div className="testimonial-header">
              <div className="testimonial-avatar"></div>
              <div>
                <p className="font-semibold text-white">Client Name</p>
                <p className="text-sm text-gray-500">Company / Role</p>
              </div>
            </div>
            <p className="card-text">
              "Add client testimonial here. Share what the client appreciated about working with you and the impact of your work."
            </p>
            <div className="testimonial-stars">
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </div>
          </div>
        </div>

        <p className="text-center text-gray-500 text-xs mt-8">
        </p>
      </div>
    </section>
  );
}
