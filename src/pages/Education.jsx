import "../styles/education.css";

export default function Education() {
  return (
    <div className="education-page">

      {/* HEADER */}
      <div className="education-header">
        <h1>📚 Education & Learning Support</h1>
        <p>
          Empowering students and communities through accessible and inclusive
          education.
        </p>
      </div>

      {/* QUICK ACTIONS */}
      <div className="education-actions">

        <div className="edu-card resources">
          <h3>Learning Resources</h3>
          <p>
            Access and share books, notes, and digital learning materials.
          </p>
          <button>Explore Resources</button>
        </div>

        <div className="edu-card mentorship">
          <h3>Mentorship</h3>
          <p>
            Connect students with mentors, teachers, and volunteers.
          </p>
          <button>Find Mentor</button>
        </div>

        <div className="edu-card programs">
          <h3>Community Programs</h3>
          <p>
            Participate in workshops, skill-building sessions, and initiatives.
          </p>
          <button>View Programs</button>
        </div>

      </div>

      {/* FEATURED CONTENT */}
      <div className="education-content">

        <h2>Featured Learning Resources</h2>

        <div className="resource-grid">

          <div className="resource-card">
            <h4>📘 Digital Literacy</h4>
            <p>Basics of computer usage and internet safety.</p>
          </div>

          <div className="resource-card">
            <h4>📗 Mathematics Fundamentals</h4>
            <p>Essential concepts for school-level mathematics.</p>
          </div>

          <div className="resource-card">
            <h4>📙 Career Guidance</h4>
            <p>Information about career paths and skill development.</p>
          </div>

        </div>

      </div>

      {/* INFO SECTION */}
      <div className="education-info">
        <h2>Why Education Matters</h2>
        <p>
          Education builds stronger communities by enabling individuals to
          access opportunities, develop skills, and contribute meaningfully to
          society. This platform aims to bridge educational gaps through
          collaboration and resource sharing.
        </p>
      </div>

    </div>
  );
}
