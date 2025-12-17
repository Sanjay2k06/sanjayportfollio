import { motion } from 'framer-motion';
import { Mail, User, Briefcase } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Let's Connect</h2>
          <p className="contact-intro">
            Interested in collaboration, projects, or technology solutions?
            <br />
            Let's build something amazing together.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <User size={24} />
              <div>
                <span className="contact-label">Name</span>
                <span className="contact-value">Sanjay</span>
              </div>
            </div>

            <div className="contact-item">
              <Briefcase size={24} />
              <div>
                <span className="contact-label">Role</span>
                <span className="contact-value">
                  CSE Student | Developer | Founder
                </span>
              </div>
            </div>

            <div className="contact-item">
              <Mail size={24} />
              <div>
                <span className="contact-label">Email</span>
                <a href="mailto:sanjay@example.com" className="contact-value email-link">
                  sanjay@example.com
                </a>
              </div>
            </div>
          </div>

          <a href="mailto:sanjay@example.com" className="contact-button">
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;