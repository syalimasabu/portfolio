import React from "react";

const Education = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Educational Background</h2>

      <div style={styles.card}>
        <h3 style={styles.title}>Secondary Education</h3>
        <p style={styles.text}>
          Successfully completed 10th Grade from{" "}
          <strong>GGHSS Cottonhill</strong>.
        </p>
        <p style={styles.year}>2019 – 2020</p>
      </div>

      <div style={styles.card}>
        <h3 style={styles.title}>Higher Secondary Education</h3>
        <p style={styles.text}>
          Completed Higher Secondary (Plus Two) from{" "}
          <strong>GGHSS Cottonhill</strong>.
        </p>
        <p style={styles.year}>2020 – 2022</p>
      </div>

      <div style={styles.card}>
        <h3 style={styles.title}>Bachelor of Science (BSc Chemistry)</h3>
        <p style={styles.text}>
          Pursued Bachelor's Degree in Chemistry from{" "}
          <strong>HHMSPB NSS College for Women</strong>.
        </p>
        <p style={styles.year}>2022 – 2025</p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "70px 20px",
    background: "linear-gradient(135deg, #f3e7ff, #e0c3fc)",
    minHeight: "100vh",
  },

  heading: {
    fontSize: "34px",
    marginBottom: "50px",
    color: "#5e35b1",
    fontWeight: "bold",
    letterSpacing: "1px",
  },

  card: {
    backgroundColor: "#ffffff",
    maxWidth: "550px",
    margin: "25px auto",
    padding: "30px",
    borderRadius: "18px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
    transition: "all 0.3s ease",
  },

  title: {
    fontSize: "22px",
    marginBottom: "12px",
    color: "#7C83FD",
    fontWeight: "600",
  },

  text: {
    fontSize: "16px",
    color: "#444",
    marginBottom: "10px",
    lineHeight: "1.7",
  },

  year: {
    fontWeight: "bold",
    color: "#6a1b9a",
    fontSize: "15px",
  },
};

export default Education;