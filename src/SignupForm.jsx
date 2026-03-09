import { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [captchaError, setCaptchaError] = useState(false);
  const [message, setMessage] = useState("");
  const [captchaToken, setCaptchaToken] = useState(null);
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasTrackedFormStart, setHasTrackedFormStart] = useState(false);

  const captchaRef = useRef(null);

  const trackEvent = (eventName, params = {}) => {
    window.gtag?.("event", eventName, {
      form_name: "signup_form",
      page: "landing_page",
      debug_mode: true,
      ...params,
    });
    console.log(`GA event fired: ${eventName}`, params);
  };

  const handleEmailFocus = (e) => {
    e.target.select();

    if (!hasTrackedFormStart) {
      trackEvent("form_start");
      setHasTrackedFormStart(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsError(false);

    console.log("SUBMIT ATTEMPT START");
    trackEvent("waitlist_signup_submit_attempt");

    if (!captchaToken) {
      setCaptchaError(true);
      setIsError(true);
      setMessage("Please verify you are a human! 🤖");

      trackEvent("waitlist_signup_missing_captcha");
      return;
    }

    setCaptchaError(false);
    setIsSubmitting(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, captchaToken }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setIsError(false);
        setMessage("You're on the list ☕️");
        setEmail("");
        setHasTrackedFormStart(false);

        trackEvent("waitlist_signup_success", {
          method: "email_form",
        });
      } else {
        setIsError(true);
        setMessage(data.error || "Something went wrong.");

        if (data.event === "waitlist_signup_duplicate_email") {
          trackEvent("waitlist_signup_duplicate_email", {
            status_code: res.status,
          });
        } else {
          trackEvent(data.event || "waitlist_signup_error", {
            status_code: res.status,
          });
        }
      }
    } catch {
      setIsError(true);
      setMessage("Server connection failed.");

      trackEvent("waitlist_signup_server_connection_failed");
    } finally {
      setIsSubmitting(false);
      setCaptchaToken(null);
      captchaRef.current?.reset();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="signup-form">
      <div className="signup-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={handleEmailFocus}
          placeholder="Email"
          required
          className="email-input"
          disabled={isSubmitting}
        />

        <button
          type="submit"
          className={`subscribe-btn ${isSubmitting ? "is-loading" : ""}`}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting" : "Subscribe"}
        </button>
      </div>

      <div className={`captcha-container ${captchaError ? "captcha-error" : ""}`}>
        <ReCAPTCHA
          ref={captchaRef}
          sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
          theme="dark"
          onChange={(token) => {
            setCaptchaToken(token);
            setCaptchaError(false);
            setIsError(false);
          }}
          onExpired={() => setCaptchaToken(null)}
        />
      </div>

      {message && (
        <p
          className={`status-message is-visible ${
            isError ? "is-error" : "is-success"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}