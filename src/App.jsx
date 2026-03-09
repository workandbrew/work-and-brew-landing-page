import "./App.css";
import SignupForm from "./SignupForm";
import { Routes, Route, Link } from "react-router-dom";
import Privacy from "./Privacy";
import Terms from "./Terms";

export default function App() {
  return (
    <div className="page">
      <div className="background-overlay"></div>

      <img
        src="/transparent-logo.png" 
        alt="Work & Brew logo"
        className="logo-img"
      />

      <main className="signup-center">
        <div className="hero-container">
          
          <div className="signup-card">
            <div className="signup-header">
              <h1 className="signup-title">
                <span>Work &amp; Brew —</span>
                <span>Launching 2026</span>
              </h1>
              
              <p className="signup-subtitle">
                Bringing community, productivity & work-friendly cafés together
                in one app based in NYC by natives.
              </p>
            </div>

            <label className="signup-label">
              Be First To Know When We Launch In NYC!
            </label>

            <div className="signup-form-wrap">
              <SignupForm />
            </div>
          </div>

          <div className="phone-mockup-container">
             <img 
               src="/iphone-img.png" 
               alt="App Preview" 
               className="iphone-img" 
             />
          </div>
          <footer className="legal-footer">
            <p>
            © 2026 Work & Brew™. All rights reserved.
              <span className="footer-links">
                <Link to="/privacy">Privacy Policy</Link>
                <span className="divider">|</span>
                <Link to="/terms">Terms of Service</Link>
              </span>
            </p>
          </footer>
        <LegalRoutes />
        </div>
      </main>
    </div>
  );
  
  function LegalRoutes() {
  return (
    <Routes>
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
    </Routes>
  );
}
}