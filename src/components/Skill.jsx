import React from 'react'
const Skill = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.mainHeading}>My Technical Skills</h2>

      <div style={styles.section}>
        <h3 style={styles.heading}>Frontend Development</h3>
        <ul style={styles.list}>
          <li>HTML -Creating structured and semantic web pages</li>
          <li>CSS -Styling responsive and modern user interfaces</li>
          <li>JavaScript - Adding interactivity and dynamic behavior</li>
          <li>React.js -Building reusable UI components and SPA applications</li>
        </ul>
      </div>

      <div style={styles.section}>
        <h3 style={styles.heading}>Backend Development</h3>
        <ul style={styles.list}>
          <li>Node.js - Server-side development using JavaScript</li>
          <li>Express.js - Creating RESTful APIs and backend logic</li>
          <li>MongoDB - Managing NoSQL databases efficiently</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "50px 20px",
    background: "linear-gradient(135deg, #f3e7ff, #e0c3fc)",
    minHeight: "100vh"
  },
  mainHeading: {
    fontSize: "30px",
    marginBottom: "40px",
    color: "#6a1b9a"
  },
  section: {
    marginBottom: "40px"
  },
  heading: {
    fontSize: "22px",
    color: "#7C83FD",
    marginBottom: "15px"
  },
  list: {
    listStyleType: "none",
    padding: 0,
    lineHeight: "1.8",
    fontSize: "16px",
    maxWidth: "600px",
    margin: "0 auto",
    color: "#333"
  }
};



export default Skill