/**
 * Footer — Brand info, quick links, and contact section.
 */
export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <div className="footer__brand-name">
              3 Sister <span>Collection</span>
            </div>
            <p className="footer__brand-desc">
              Your destination for premium South Asian fashion. 
              From handwoven Banarasi sarees to authentic Nepali cultural wear — 
              we celebrate tradition with a modern touch.
            </p>
          </div>

          <div>
            <h4 className="footer__heading">Categories</h4>
            <ul className="footer__links">
              <li><a href="#products" className="footer__link">Sarees</a></li>
              <li><a href="#products" className="footer__link">Kurta Sets</a></li>
              <li><a href="#products" className="footer__link">Lehenga Choli</a></li>
              <li><a href="#products" className="footer__link">Nepali Cultural Wear</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Contact Us</h4>
            <ul className="footer__links">
              <li>
                <a
                  href="https://wa.me/9779849520546"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  💬 WhatsApp
                </a>
              </li>
              <li><span className="footer__link">📍 Tulsipur 9 Dang, Nepal</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          © {new Date().getFullYear()} 3 Sister Collection. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
