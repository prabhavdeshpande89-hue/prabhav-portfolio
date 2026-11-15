
export default function Resume() {
  const styles = {
    page: {
      padding: "3rem",
      paddingTop: "6rem",
      color: "#eaeaea",
      background: "radial-gradient(circle at top, #0f2027, #000)",
      fontFamily: "Inter, sans-serif",
      minHeight: "100vh",
    },

    header: { marginBottom: "2rem" },
    title: {
      color: "#00d4ff",
      fontSize: "2.2rem",
      marginBottom: "0.3rem",
    },
    subtitle: { opacity: 0.7 },

    topGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "2rem",
      marginTop: "2rem",
    },

    card: {
      background: "rgba(255,255,255,0.05)",
      padding: "1.5rem",
      borderRadius: "14px",
      backdropFilter: "blur(12px)",
      boxShadow: "0 0 30px rgba(0,0,0,0.6)",
    },

    sectionTitle: {
      color: "#00d4ff",
      marginBottom: "0.8rem",
    },
    name: {
      fontSize: "1.5rem",
      fontWeight: "600",
      marginBottom: "0.3rem",
    },
    role: { opacity: 0.8, marginBottom: "0.8rem" },
    info: {
      fontSize: "0.9rem",
      opacity: 0.85,
      marginBottom: "0.4rem",
    },

    list: { paddingLeft: "1.2rem", lineHeight: 1.8 },

    skillsWrap: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
    },
    skill: {
      padding: "6px 14px",
      background: "#111",
      borderRadius: "20px",
      fontSize: "0.85rem",
      border: "1px solid rgba(0,212,255,0.25)",
    },

    divider: { marginTop: "2rem" },

    educationItem: {
      marginBottom: "1.5rem",
      lineHeight: 1.7,
    },

    status: {
      display: "inline-block",
      color: "#00d4ff",
      fontSize: "0.8rem",
      border: "1px solid rgba(0,212,255,0.3)",
      padding: "4px 12px",
      borderRadius: "20px",
      marginTop: "8px",
    },

    pdfWrapper: { marginTop: "2rem" },

    pdf: {
      width: "100%",
      height: "700px",
      borderRadius: "14px",
      background: "#222",
      border: "none",
    },

    download: {
      display: "inline-block",
      marginTop: "1.5rem",
      padding: "12px 22px",
      background: "linear-gradient(135deg, #00d4ff, #007cf0)",
      color: "#000",
      borderRadius: "12px",
      fontWeight: "600",
      textDecoration: "none",
      marginRight: "10px",
    },
  };

  const resumePath =
    `${import.meta.env.BASE_URL}Prabhav_Deshpande_Resume_Final.pdf?v=6`;

  return (
    <section style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>📄 Resume</h1>
        <p style={styles.subtitle}>
          A quick glance at my academic journey, technical expertise and projects.
        </p>
      </div>

      {/* PROFILE + PROFESSIONAL SUMMARY */}
      <div style={styles.topGrid}>

        <div style={styles.card}>
          <h2 style={styles.name}>Prabhav Deshpande</h2>

          <p style={styles.role}>
            MCA Student | AI & ML | Full-Stack Developer | Data Analytics
          </p>

          <p style={styles.info}>📍 Hosapete, Karnataka</p>
          <p style={styles.info}>📧 prabhavd2004@gmail.com</p>
          <p style={styles.info}>📞 +91 9481265714</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.sectionTitle}>Professional Summary</h3>

          <p style={{ lineHeight: 1.7 }}>
            Computer Applications graduate with a BCA Honours degree
            and CGPA of 8.14, currently pursuing MCA at Chanakya
            University. Interested in Artificial Intelligence,
            Machine Learning, Data Analytics and Full-Stack Development.
            Experienced in building AI-powered applications, REST APIs,
            data-driven solutions and cloud-based systems using modern
            technologies. Passionate about developing scalable,
            practical solutions and continuously exploring emerging
            technologies.
          </p>
        </div>

      </div>

      {/* EDUCATION */}
      <div style={{ ...styles.card, ...styles.divider }}>
        <h3 style={styles.sectionTitle}>🎓 Education</h3>

        <div style={styles.educationItem}>
          <h3>Master of Computer Applications (MCA)</h3>
          <p>Chanakya University, Bengaluru</p>
          <span style={styles.status}>Currently Pursuing</span>
        </div>

        <div style={styles.educationItem}>
          <h3>
            Bachelor of Computer Applications (Honours)
          </h3>
          <p>Chanakya University, Bengaluru</p>
          <p>CGPA: <strong>8.14 / 10</strong></p>
          <span style={styles.status}>
            Successfully Completed | 2026
          </span>
        </div>
      </div>

      {/* PROJECTS */}
      <div style={{ ...styles.card, ...styles.divider }}>
        <h3 style={styles.sectionTitle}>💼 Key Projects</h3>

        <ul style={styles.list}>
          <li>
            <strong>VideoNote AI</strong> – AI-powered YouTube
            transcription and structured note generation platform.
          </li>

          <li>
            <strong>Skillora – AI Learning Marketplace</strong> –
            AI-powered educational resource discovery and learning
            assistance platform with PayPal integration.
          </li>

          <li>
            <strong>Universal File to PDF Converter</strong> –
            Full-stack document conversion application.
          </li>

          <li>
            <strong>Cloud-Based RBAC System</strong> –
            Role-based access control application using cloud
            technologies.
          </li>

          <li>
            <strong>Telecom Churn Analysis</strong> –
            Customer churn analysis using data analytics and
            machine learning.
          </li>

          <li>
            <strong>Real-Time Weather Analytics</strong> –
            Weather data processing and visualization project.
          </li>
        </ul>
      </div>

      {/* SKILLS */}
      <div style={{ ...styles.card, ...styles.divider }}>
        <h3 style={styles.sectionTitle}>🛠 Technical Skills</h3>

        <div style={styles.skillsWrap}>
          {[
            "Python",
            "Java",
            "C/C++",
            "JavaScript",
            "TypeScript",
            "React.js",
            "FastAPI",
            "Node.js",
            "SQL",
            "MongoDB",
            "Power BI",
            "Pandas",
            "NumPy",
            "Machine Learning",
            "Generative AI",
            "Git & GitHub",
            "AWS",
            "Linux",
            "Tailwind CSS",
          ].map((skill) => (
            <span key={skill} style={styles.skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* EXPERIENCE */}
      <div style={{ ...styles.card, ...styles.divider }}>
        <h3 style={styles.sectionTitle}>💼 Experience</h3>

        <h3>App Admin Intern</h3>
        <p>Daivbharathi | Dec 2025 – Present</p>

        <p style={{ lineHeight: 1.7, marginTop: "10px" }}>
          Managing application content, backend configurations,
          and coordinating with the development team to support
          smooth platform operations.
        </p>
      </div>

      {/* RESUME PDF */}
      <div style={styles.pdfWrapper}>
        <h3 style={styles.sectionTitle}>📄 Download My Resume</h3>

        <iframe
          src={resumePath}
          title="Prabhav Deshpande Resume"
          style={styles.pdf}
        />

        <a
          href={resumePath}
          target="_blank"
          rel="noopener noreferrer"
          style={styles.download}
        >
          📄 View Resume
        </a>

        <a
          href={resumePath}
          download
          style={styles.download}
        >
          ⬇ Download Resume
        </a>
      </div>

    </section>
  );
}
