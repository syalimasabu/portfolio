import React from 'react'

const Education = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>My Education</h2>

      <div style={styles.card}>
        <h3 style={styles.title}>10th Grade</h3>
        <p style={styles.text}>
          Completed my 10th from <strong>GGHSS Cottonhill</strong>
        </p>
        <p style={styles.year}>2019 - 2020</p>
      </div>

      <div style={styles.card}>
        <h3 style={styles.title}>Higher Secondary (Plus Two)</h3>
        <p style={styles.text}>
          Completed Plus Two from <strong>GGHSS Cottonhill</strong>
        </p>
        <p style={styles.year}>2020 - 2022</p>
      </div>

      <div style={styles.card}>
        <h3 style={styles.title}>Bachelor's Degree</h3>
        <p style={styles.text}>
          Completed my Degree in Bsc Chemistry from <strong>HHMSPB NSS COLLEGE FOR WOMEN</strong>
        </p>
        <p style={styles.year}>2022 - 2025 Batch</p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "60px 20px",
    background: "linear-gradient(135deg, #f3e7ff, #e0c3fc)",
    minHeight: "100vh"
  },
  heading: {
    fontSize: "30px",
    marginBottom: "40px",
    color: "#6a1b9a"
  },
  card: {
    backgroundColor: "#ffffff",
    maxWidth: "500px",
    margin: "20px auto",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
  },
  title: {
    fontSize: "20px",
    marginBottom: "10px",
    color: "#7C83FD"
  },
  text: {
    fontSize: "16px",
    color: "#333",
    marginBottom: "8px"
  },
  year: {
    fontWeight: "bold",
    color: "#6a1b9a"
  }
};


export default Education