const { useState, useEffect } = React;

function App() {
  // making variables for the form inputs
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [myShadow, setMyShadow] = useState("none");

  // function to open the website
  const
   goToWebsite = () => {
    window.open("https://www.tickytech.com", "_blank");
  };

  // logic for navbar shadow when we scroll
  useEffect(() => {
    const 
    handleScroll = () => {
      if (window.scrollY > 50) {
        setMyShadow("0px 4px 10px rgba(0,0,0,0.5)");
      } else {
        setMyShadow("none");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // checking the form data before alert
  const
   checkForm = (e) => {
    e.preventDefault();
    
    // validation logic starts here
    if (name.trim() === "") {
      alert("Please enter your name!");
      return;
    }

    if (email.trim() === "") {
      alert("Email field cannot be blank!");
      return;
    }

    // basic check for @ and . in email
    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      alert("Please enter a valid email address with @ and .");
      return;
    }

    if (msg.trim().length < 5) {
      alert("Your message is too short. Please write more.");
      return;
    }

    alert
    ("Hi " + name + ", TickyTech team will contact you soon on " + email);
    
    // resetting the boxes
    setName("");
    setEmail("");
    setMsg("");
  };

  return (
    <div>
      {/* Navbar section */}
      <nav className="navbar" style={{ boxShadow: myShadow }}>
        <div className="logo">
          TICKY <span style={{color: '#1d15a9'}}>TECH</span>
        </div>

        <div className="menu">
          <span>Home</span>
          <span>About</span>
          <span>Services</span>
          <span>Contact</span>
        </div>
      </nav>

      {/* Main Hero part */}
      <section className="hero">
        <h1>"Your Future Clock Is Ticking"</h1>
        <p>We build modern, scalable, and intuitive digital solutions that drive business growth in the 21st century.</p>
        <p>.</p>
        <button onClick={goToWebsite}>start your project</button>
      </section>

      {/* About TickyTech section */}
      <section className="section">
        <h2>About our mission</h2>
        

        <p>TickyTech is dedicated to bridging the gap between complex technology and seamless user experiences. 
          Our values focus on transparency, high-performance code, and unique selling propositions.</p>
      </section>

      {/* Services part */}
      <section className="section">
        <h2>Products & Services</h2>
        <div className="cards">
          <div className="card">
            <h3>Web Development</h3>
            <p>*</p>
            <p>Building responsive applications using React, Node, and modern cloud architecture.</p>
          </div>

          <div className="card">
            <h3>Digital Strategy</h3>
            <p>*</p>
            <p>Scaling your business with data-driven insights and cutting-edge tech consulting.</p>
          </div>

          <div className="card">
            <h3>App Design</h3>
            <p>*</p>
            <p>Crafting intuitive UI/UX experiences that users love and stay engaged with.</p>
          </div>

        </div>
      </section>

      {/* Contact Form part */}
      <section className="section">
        <h2>Contact Us</h2>
        <p>Get in touch with us to discuss your project!</p>
        <p>Email: contact@tickytech.com</p>
        <p>Website: <a href="https://www.tickytech.com" target="_blank" rel="noopener noreferrer" style={{color:'#1D15A9'}}>www.tickytech.com</a></p>
        <p>.</p>

        <div className="contact-form">
          <form onSubmit={checkForm}>
            <input 
              type="text" 
              placeholder="Your Name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input 
              type="email" 
              placeholder="Your Email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <textarea 
              placeholder="Your Message" 
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
            ></textarea>
            <button type="submit"> Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer part */}
      <footer className="footer">
        <p>&copy; 2026 TickyTech. All rights reserved.</p>

        <div className="socials">
          <a href="https://www.instagram.com/tickytechofficial" target="_blank" rel="noopener noreferrer">
            <span>Instagram</span>
          </a>
          <a href="https://www.linkedin.com/company/tickytech/" target="_blank" rel="noopener noreferrer">
            <span>LinkedIn</span>
          </a>
          <a href="https://x.com/TickyTechPvtLtd" target="_blank" rel="noopener noreferrer">
            <span>Twitter</span>
          </a>
        </div>
      </footer>
    </div>
  );
  
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);