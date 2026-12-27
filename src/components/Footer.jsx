import { SOCIAL_LINKS } from "./home/homeData";
import "./home/Hero.css";

function Footer() {
  return (
    <footer className="home-footer" aria-label="Social links and footer">
      <div className="home-footer-bar">
        <span className="home-footer-label">Connect with me</span>

        <div className="home-footer-icons">
          {SOCIAL_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                className="home-footer-icon-btn"
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <Icon aria-hidden="true" />
              </a>
            );
          })}
        </div>

        <p className="home-footer-copy">
          © {new Date().getFullYear()} Prabhav Deshpande
        </p>
      </div>
    </footer>
  );
}

export default Footer;
