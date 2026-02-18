import React from 'react'
const AboutMe = () => {
  return (
    <div style={{
      textAlign: "center",
      padding: "40px 20px",
      background: "linear-gradient(135deg, #f3e7ff, #e0c3fc)",
      minHeight: "100vh"
    }}>

      <img 
        src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCVk34DPmi_H0yY1SBbd61RJi4WfegVpcwGA&s'
        alt="Syalima Sabu"
        style={{
          width: "170px",
          height: "170px",
          borderRadius: "50%",
          objectFit: "cover",
          boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
          marginBottom: "20px"
        }}
      /> 

      <h2 style={{ color: "#7C83FD", fontSize: "28px" }}>
        Syalima Sabu
      </h2> 

      <p style={{
        maxWidth: "700px",
        margin: "15px auto",
        fontSize: "16px",
        lineHeight: "1.7",
        color: "#333"
      }}>
        Hello! I am a <strong>MERN Stack Student</strong> with a strong 
        interest in web development and modern technologies. I enjoy 
        building responsive, user-friendly, and dynamic web applications 
        that provide a great user experience.
      </p>

      <p style={{
        maxWidth: "700px",
        margin: "15px auto",
        fontSize: "16px",
        lineHeight: "1.7",
        color: "#333"
      }}>
        I have experience working with <strong>React, Node.js, and MongoDB</strong>. 
        I am passionate about learning new technologies and continuously 
        improving my skills to become a professional full-stack developer.
      </p>

    </div>
  )
}

export default AboutMe