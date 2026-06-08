import "./App.css";

function App() {
  return (
    <div className="container">
      <header className="hero">
        <h1>Aditya Menon</h1>
        <h2>B.Tech Artificial Intelligence Student</h2>
        <p>
          St. Vincent Pallotti College of Engineering and Technology
        </p>
      </header>

      <section>
        <h2>Skills</h2>
        <div className="cards">
          <div className="card">Python</div>
          <div className="card">C</div>
          <div className="card">Machine Learning</div>
        </div>
      </section>

      <section>
        <h2>Projects</h2>

        <div className="card">
          <h3>Lost & Found Management System</h3>
          <p>Platform for managing lost and found items.</p>
        </div>

        <div className="card">
          <h3>AI-Based Hand Gesture Control</h3>
          <p>Control laptops and PCs using hand gestures.</p>
        </div>

        <div className="card">
          <h3>Game of Trades</h3>
          <p>Virtual stock trading platform.</p>
        </div>
      </section>

      <section>
        <h2>Contact</h2>
        <p>Email: menonaditya216@gmail.com</p>
        <p>GitHub: AdiMenon07</p>
      </section>
    </div>
  );
}

export default App;