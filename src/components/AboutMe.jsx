
import React from "react";

function AboutMe() {
  const styles = {
    wrapper: {
      backgroundColor: "#0b0f14",
      minHeight: "100vh",
      paddingBottom: "60px",
    },
    section: {
      padding: "60px 40px",
      maxWidth: "1000px",
      margin: "0 auto",
      fontFamily: "Poppins, sans-serif",
    },
    title: {
      color: "#00bfff",
      fontSize: "28px",
      marginBottom: "25px",
      fontWeight: "600",
    },
    card: {
      background:
        "linear-gradient(145deg, rgba(20,20,20,0.95), rgba(12,12,12,0.95))",
      padding: "32px",
      borderRadius: "20px",
      boxShadow: "0 0 35px rgba(0,191,255,0.08)",
      marginBottom: "50px",
    },
    text: {
      color: "#d1d5db",
      lineHeight: "1.8",
      fontSize: "16px",
      marginBottom: "18px",
    },
    highlight: {
      color: "#ffffff",
      fontWeight: "600",
    },
    accent: {
      color: "#00bfff",
      fontWeight: "600",
    },
    sectionSpacing: {
      marginTop: "60px",
    },
    eduCard: {
      background: "linear-gradient(145deg, #0f1b2d, #0c1625)",
      padding: "30px",
      borderRadius: "20px",
      border: "1px solid rgba(0,191,255,0.15)",
      boxShadow: "0 0 30px rgba(0,191,255,0.08)",
      marginBottom: "25px",
    },
    eduTitle: {
      color: "#00bfff",
      marginBottom: "10px",
      fontSize: "19px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontWeight: "600",
    },
    school: {
      fontWeight: "500",
      color: "#ffffff",
      marginBottom: "6px",
    },
    status: {
      display: "inline-block",
      color: "#22d3ee",
      background: "rgba(34,211,238,0.08)",
      border: "1px solid rgba(34,211,238,0.25)",
      padding: "5px 12px",
      borderRadius: "20px",
      fontSize: "13px",
      marginTop: "8px",
      fontWeight: "600",
    },
    footer: {
      textAlign: "center",
      marginTop: "80px",
      color: "#9ca3af",
      fontSize: "14px",
    },
  };

  return (
    <div style={styles.wrapper}>
      <section style={styles.section}>

        {/* ================= ABOUT ME ================= */}
        <h2 style={styles.title}>About Me</h2>

        <div style={styles.card}>
          <p style={styles.text}>
            Hi, I'm{" "}
            <span style={styles.highlight}>Prabhav Deshpande</span>,
            a passionate technology enthusiast and Computer Applications
            graduate currently pursuing{" "}
            <span style={styles.highlight}>
              Master of Computer Applications (MCA)
            </span>{" "}
            at{" "}
            <span style={styles.highlight}>
              Chanakya University, Bengaluru
            </span>.
          </p>

          <p style={styles.text}>
            I have a strong interest in{" "}
            <span style={styles.highlight}>Artificial Intelligence</span>,{" "}
            <span style={styles.highlight}>Machine Learning</span>,{" "}
            <span style={styles.highlight}>Data Analytics</span>, and{" "}
            <span style={styles.highlight}>Cloud Computing</span>.
            I enjoy transforming ideas into practical solutions,
            building intelligent applications, and exploring emerging
            technologies.
          </p>

          <p style={styles.text}>
            Skilled in
            <span style={styles.accent}>
              {" "}Python, Java, C/C++, JavaScript, React, HTML/CSS
            </span>
            , along with technologies and tools like
            <span style={styles.accent}>
              {" "}FastAPI, SQL, MongoDB, Git/GitHub, AWS, Power BI,
              Tableau, and Linux
            </span>.
          </p>

          <p style={styles.text}>
            I successfully completed my{" "}
            <span style={styles.highlight}>
              Bachelor of Computer Applications (Honours)
            </span>{" "}
            with a CGPA of{" "}
            <span style={styles.accent}>8.14 / 10</span>.
            Currently pursuing my MCA, I am focused on strengthening
            my technical expertise, developing industry-oriented
            projects, and contributing to real-world technology solutions.
          </p>
        </div>

        {/* ================= EDUCATION ================= */}
        <div style={styles.sectionSpacing}>
          <h2 style={styles.title}>Education</h2>

          {/* MCA */}
          <div style={styles.eduCard}>
            <h3 style={styles.eduTitle}>
              <span>🎓</span>
              Master of Computer Applications (MCA)
            </h3>

            <p style={styles.school}>
              Chanakya University — Bengaluru
            </p>

            <span style={styles.status}>
              Currently Pursuing
            </span>
          </div>

          {/* BCA HONOURS */}
          <div style={styles.eduCard}>
            <h3 style={styles.eduTitle}>
              <span>🎓</span>
              Bachelor of Computer Applications (Honours)
            </h3>

            <p style={styles.school}>
              Chanakya University — Bengaluru
            </p>

            <p style={styles.text}>
              CGPA: <strong>8.14 / 10</strong>
            </p>

            <span style={styles.status}>
              Successfully Completed | 2026
            </span>
          </div>
        </div>

        {/* ================= EXPERIENCE ================= */}
        <div style={styles.sectionSpacing}>
          <h2 style={styles.title}>Experience</h2>

          <div style={styles.eduCard}>
            <h3 style={styles.eduTitle}>
              <span>💼</span>
              App Admin Intern
            </h3>

            <p style={styles.school}>
              Daivbharathi | Dec 2025 – Present
            </p>

            <p style={styles.text}>
              Managing app content, backend configurations, and
              coordinating with the development team to ensure
              smooth platform operations.
            </p>
          </div>
        </div>

        {/* ================= FOOTER ================= */}
        <div style={styles.footer}>
          © 2026 Prabhav Deshpande — Built with React
        </div>

      </section>
    </div>
  );
}

export default AboutMe;
