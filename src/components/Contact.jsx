import React from "react";

const Contact = () => {
  return (
    <div style={styles.container}>
      
      <div style={styles.card}>
        <h2 style={styles.heading}>Contact Me</h2>

        {/* Contact Information */}
        <div style={styles.infoBox}>
          <p style={styles.infoItem}>
            <span style={styles.icon}>📍</span>
            <strong> Address:</strong><br />
            TC 51/2491(1), Gourisankaram <br />
            Njalikonam, Aramada PO
          </p>

          <p style={styles.infoItem}>
            <span style={styles.icon}>📧</span>
            <strong> Email:</strong> saluparu78@gmail.com
          </p>

          <p style={styles.infoItem}>
            <span style={styles.icon}>📞</span>
            <strong> Phone:</strong> 6282707179
          </p>
        </div>
      </div>

    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "50vh",
    padding: "40px 20px",
    background: "linear-gradient(135deg, #e0c3fc, #f9f9ff)"
  },

  card: {
    backgroundColor: "white",
    padding: "40px 30px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    maxWidth: "500px",
    width: "100%",
    textAlign: "center",
    transition: "0.3s"
  },

  heading: {
    fontSize: "32px",
    marginBottom: "30px",
    color: "#6a1b9a",
    fontWeight: "bold",
    letterSpacing: "1px"
  },

  infoBox: {
    fontSize: "16px",
    color: "#444",
    lineHeight: "1.8"
  },

  infoItem: {
    marginBottom: "20px"
  },

  icon: {
    fontSize: "18px",
    marginRight: "5px"
  }
};

export default Contact;