import "./Footer.css";
import guideVibesLogo from "../../assets/logo.svg"
import playStoreIcon from "../../assets/footer-playStore.svg"
import appStoreIcon from "../../assets/footer-appStore.svg"
import youtubeIcon from "../../assets/footer-youtube.svg";
import whatsAppIcon from "../../assets/footer-whatsApp.svg";
import xIcon from "../../assets/footer-x.svg";
import instaIcon from "../../assets/footer-insta.svg";


export function Footer() {
    return(
<footer className="footer">
<div className="footer__content">
    <div className="footer__header">
        <img  src={youtubeIcon} alt="youtube-icon" className="footer__header-icon" />
        <img  src={whatsAppIcon} alt="whatsApp-icon" className="footer__header-icon" />
        <img  src={xIcon} alt="x-icon" className="footer__header-icon" />
        <img src={instaIcon} alt="insta-icon" className="footer__header-icon" />
    </div>
    <div className="footer__main">
    <div className="footer__info">
           <div className="footer__logo">
            <img src={guideVibesLogo} alt="guide-vibes-logo" className="footer__logo-img" />
        </div>
        <div className="footer__column footer__column_a ">
            <ul className="footer__links">
                <li className="footer__link">Contact </li>
                <li className="footer__link">Legal & Privacy </li>
                <li className="footer__link">Careers</li>
            </ul>
        </div>
        <div className="footer__column footer__column_b">
            <ul className="footer__links">
                <li className="footer__link">Blog </li>
                <li className="footer__link">Become a Guide</li>
                <li className="footer__link">News</li>
            </ul>
        </div>
      
        <div className="footer__column footer__column_c">
            <p className="footer__column_c-title">Mobile</p>
            <ul className="footer__column_c-apps">
                <li className="footer__column_c-app">
                    <img src={playStoreIcon} alt="playStore-image" className="footer__column_c-img" />
                </li>
                <li className="footer__column_c-app">
                            <img src={appStoreIcon} alt="appStore-icon" className="footer__column_c-img" />
                </li>
            </ul>
           
        </div>

    </div>
      <p className="footer__column_c-signature"> &copy; 2026 Guide Vibes. All rights reserved</p></div>
  
</div>
      
</footer>
)
}