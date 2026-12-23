import { useEffect, useState } from "react";
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import MagneticButton from "./MagneticButton";

const getIstClock = () => {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--";
  }
};

const Contact = () => {
  const [istTime, setIstTime] = useState(getIstClock);
  const [copiedMsg, setCopiedMsg] = useState("");

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(getIstClock()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const copyText = (text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedMsg(label);
    window.setTimeout(() => setCopiedMsg(""), 1800);
  };

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <div className="contact-top-bar">
          <p className="section-kicker">NEXT ISSUE / YOUR PROJECT</p>
          <span className="contact-beacon">
            <span className="contact-beacon-dot" aria-hidden="true" />
            KOTA, IN · {istTime} IST · AVAILABLE FOR SWE
          </span>
        </div>
        <h3 className="contact-heading">
          Let's <span>Talk</span>
        </h3>
        <a className="contact-email-cta" href="mailto:vikas11ku22@gmail.com">
          vikas11ku22@gmail.com <MdArrowOutward />
        </a>
        <div className="contact-divider"></div>
        <div className="contact-flex">
          <div className="contact-box glass-panel">
            <h4>Email</h4>
            <p>
              <a href="mailto:vikas11ku22@gmail.com" data-cursor="disable">
                vikas11ku22@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            <p>B.Tech in Computer Science Engineering — IIIT Kota</p>

            <div className="contact-cli">
              <div className="contact-cli-head">
                <span>QUICK INSPECT // CLI</span>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={() => copyText("vikas11ku22@gmail.com", "Email copied")}
                  data-cursor="disable"
                >
                  {copiedMsg || "Copy Email"}
                </button>
              </div>
              <code>
                <span className="cli-accent">$</span> npx vikas-kumar --summary
                <br />
                role .... Full-Stack &amp; AI Engineer
                <br />
                award ... 1st / 6,400+ (HackToCrack 2.0)
                <br />
                dsa ..... 800+ LeetCode · 3★ CodeChef
              </code>
            </div>
          </div>
          <div className="contact-box glass-panel">
            <h4>Social</h4>
            <MagneticButton intensity={0.2}>
              <a
                href="https://github.com/Vikaumar"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                Github <MdArrowOutward />
              </a>
            </MagneticButton>
            <MagneticButton intensity={0.2}>
              <a
                href="https://www.linkedin.com/in/vikas-kumar-536bb428a/"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                Linkedin <MdArrowOutward />
              </a>
            </MagneticButton>
            <MagneticButton intensity={0.2}>
              <a
                href="https://leetcode.com/u/Vikas_Kumar11/"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                LeetCode <MdArrowOutward />
              </a>
            </MagneticButton>
            <MagneticButton intensity={0.2}>
              <a
                href="https://www.geeksforgeeks.org/profile/vikumaroeu2"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                GeeksforGeeks <MdArrowOutward />
              </a>
            </MagneticButton>
            <MagneticButton intensity={0.2}>
              <a
                href="https://www.codechef.com/users/vikumar_16"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                CodeChef <MdArrowOutward />
              </a>
            </MagneticButton>
          </div>
          <div className="contact-box copyright-box">
            <h2>
              <MdCopyright /> 2026 <span>Vikas Kumar</span>
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
