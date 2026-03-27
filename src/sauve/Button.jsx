
function Button() {
  const styles = {
    button: {
      backgroundColor: "#4CAF50",
      border: "none",
      color: "rgba(24, 24, 24, 0.769)",
      padding: "1px 10px",
    }
  };

  return (
    <a href="https://www.youtube.com">
      <button style={styles.button}>Click me</button>
    </a>
  );
}

export default Button;