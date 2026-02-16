import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <div style={styles.container}>
      <h1>Contact Me</h1>

      <p>
        Email:
        <Link to="mailto:regmiumesh6@gmail.com" style={styles.link}>
          Umesh Regmi
        </Link>
      </p>

      <div style={styles.socials}>
        <Link
          to="https://github.com/Umesh-Regmi"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          GitHub
        </Link>

        <Link
          to="https://www.linkedin.com/in/umesh-regmi-3ba99a370/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          LinkedIn
        </Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center" as const,
    marginTop: "60px",
  },
  socials: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },
  link: {
    textDecoration: "none",
    color: "#0077b5",
    fontWeight: 500,
  },
};

export default Contact;
