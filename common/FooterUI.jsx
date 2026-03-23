import facebookIcon from './icons/facebook.svg';
import instagramIcon from './icons/instagram.svg';
import linkedinIcon from './icons/linkedin.svg';
import logoIcon from './icons/logoFooter.svg';
import youtubeIcon from './icons/youtube.svg';
import mainFooterLinks from './Config.jsx';

const FooterUI = () => {
  return (
    <div className="FooterUI custom-background-selector">
      <div className="FooterUI__inner">
        <div className="FooterUI__top">
          <div className="FooterUI__evey">
            <div className="__logo custom-text-selector">
              <img src={logoIcon} alt="Logo" />
            </div>
            <p className="custom-footer-evey-selector custom-text-selector">
              Digital platform for successful hybrid <br />
              and virtual events.
            </p>
            <div className="__social">
              <a
                className="__link"
                href="https://www.instagram.com/eveytechnologies/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={instagramIcon} alt="Instagram" />
              </a>
              <a
                className="__link"
                href="https://www.facebook.com/eveytechnologies"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={facebookIcon} alt="Facebook" />
              </a>
              <a
                className="__link"
                href="https://www.youtube.com/channel/UCYwSBG5ErVJUzLFQ-P4K6FA"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={youtubeIcon} alt="YouTube" />
              </a>
              <a
                className="__link"
                href="https://www.linkedin.com/company/evey-technologies/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={linkedinIcon} alt="LinkedIn" />
              </a>
            </div>
          </div>
          <div className="FooterUI__links">
            {mainFooterLinks.map((list, idx) => (
              <div key={idx} className="__list">
                <p className="__label custom-text-selector custom-footer-menu-group-selector">
                  {list.label}
                </p>
                <div className="__links">
                  {list.links.map((link, linkIdx) => (
                    <a
                      key={linkIdx}
                      href={link.url}
                      className="__link custom-footer-link-selector"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="FooterUI__bottom custom-text-selector">
          <div className="custom-footer-evey-selector custom-text-selector __made">
            Made with <span>❤</span> by the Evey Team
          </div>
          <div className="custom-footer-evey-selector custom-text-selector __copyright">
            Copyright © Evey Technologies, {new Date().getFullYear()}
          </div>
          <div className="__helpcenter">
            {/* Add Helpcenter Links or Details Here */}
          </div>
        </div>
      </div>

      <div className="FooterUI__FakePlayer" />
    </div>
  );
};

export default FooterUI;
