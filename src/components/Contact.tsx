import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import MagneticButton from "./MagneticButton";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <p className="section-kicker">NEXT ISSUE / YOUR PROJECT</p>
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
            <p>B.Tech in Computer Science Engineering</p>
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
                href="https://www.linkedin.com/in/vikas-kumar-iiitk"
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
                href="https://codeforces.com/profile/Vikassssssssss"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                Codeforces <MdArrowOutward />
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
