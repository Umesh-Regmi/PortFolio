const About = () => {
  return (
    <div style={styles.container}>
      <h1>About Me</h1>
      <p>
        Hello! I'm Umesh Regmi, an aspiring MERN SRACK developer with a strong
        interest in building modern web applications using React and TypeScript.
        I enjoy solving real-world problems through clean and efficient code.
      </p>

      <p>
        I am also interested in Data Science and machine learning, especially
        working on projects like crop price prediction systems. I am
        continuously learning and improving my skills to become a professional
        software developer.
      </p>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
    padding: "20px",
    textAlign: "center" as const,
  },
};

export default About;
