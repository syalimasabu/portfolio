import React from "react";

const Contact = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Contact Me</h2>

      {/* Contact Information */}
      <div style={styles.infoBox}>
        <p><strong>📍 Address:</strong> TC 51/2491(1)<br/>Gourisankaram Njalikonam Aramada PO</p>
        <p><strong>📧 Email:</strong> saluparu78@gmail.com</p>
        <p><strong>📞 Phone:</strong> 6282707179</p>
      </div>
</div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "60px 20px",
    background: "linear-gradient(135deg, #e0c3fc, #f9f9ff)",
    minHeight: "100vh"
  },
  heading: {
    fontSize: "30px",
    marginBottom: "30px",
    color: "#6a1b9a"
  },
  infoBox: {
    marginBottom: "40px",
    fontSize: "16px",
    color: "#333",
    lineHeight: "1.8"
  },
  formBox: {
    maxWidth: "400px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },
  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    minHeight: "100px"
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#7C83FD",
    color: "white",
    fontSize: "15px",
    cursor: "pointer"
  }
};

export default Contact;