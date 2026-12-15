import { profile } from "@/content/profile";
import "./contact.css";

const icons = [
  <path key="email" d="M2 5h20v14H2z M2 6l10 8L22 6" />,
  <path
    key="linkedin"
    d="M3 9h3v12H3zM6 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0ZM10 9h3v1.8c2-3.5 8-3 8 3V21h-3v-6c0-4-5-4-5 0v6h-3z"
  />,
  <path
    key="github"
    d="M9 22v-3c0-1 .2-1.7 1-2.2-4-.5-7-2-7-7 0-1.4.5-2.6 1.5-3.6C4 5 4 3.5 4.5 2.5c1.5 0 3 .8 4 1.5a14 14 0 0 1 7 0c1-.7 2.5-1.5 4-1.5.5 1 .5 2.5 0 3.7 1 1 1.5 2.2 1.5 3.6 0 5-3 6.5-7 7 .8.5 1 1.2 1 2.2v3M9 20c-5 1.5-4-3-7-3"
  />,
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="panel-content">
        <div className="contact-grid">
          <div className="contact-intro">
            <span className="status">{profile.status}</span>
            <h2 id="contact-title">
              Let’s talk about
              <br />
              <em>your team.</em>
            </h2>
            <p>
              What’s the hardest part of getting good documentation out the door
              right now? I’d love to hear about it.
            </p>
            <p className="contact-location">
              Based in Bengaluru · Open to remote work and relocation
            </p>
          </div>
          <div className="contact-links">
            {profile.contacts.map(([name, url], i) => {
              const email = url.startsWith("mailto:");
              return (
                <a
                  key={url}
                  href={url}
                  target={email ? undefined : "_blank"}
                  rel={email ? undefined : "noopener noreferrer"}
                  className="contact-link"
                >
                  <span className="contact-icon">
                    <svg
                      width="23"
                      height="23"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      {icons[i]}
                    </svg>
                  </span>
                  <span>
                    <strong>{email ? "Email" : name}</strong>
                    <span className="contact-address">
                      {email ? name : url.replace("https://", "")}
                    </span>
                  </span>
                  <span aria-hidden>↗</span>
                </a>
              );
            })}
          </div>
        </div>
        <footer>
          © 2027 Adrian Raposo · Written by Adrian. Built with AI. Overthought
          by both.
        </footer>
      </div>
    </section>
  );
}
