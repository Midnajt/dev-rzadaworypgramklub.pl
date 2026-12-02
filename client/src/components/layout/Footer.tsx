import { useTranslation } from "react-i18next";
import { FacebookIcon } from "@/components/icons/FacebookIcon";
import { assets } from "@/config/assets";
import { site } from "@/config/site";
import { HashLink } from "./HashLink";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__bar">
          <div className="site-footer__identity">
            <nav className="site-footer__nav" aria-label={t("footer.nav")}>
              <HashLink to="#">{t("nav.home")}</HashLink>
              <HashLink to="#/aktualnosci">{t("nav.news")}</HashLink>
              <HashLink to="#/faq">{t("nav.faq")}</HashLink>
              <HashLink to="#/regulamin">{t("nav.regulations")}</HashLink>
              <a href={site.amodit} rel="noopener noreferrer" target="_blank">
                {t("nav.login")}
              </a>
              <HashLink className="btn btn--primary" to="#/kontakt">
                {t("contact.title")}
              </HashLink>
            </nav>
          </div>
          <div className="site-footer__contact">
            <p className="site-footer__phone">
              <a href={`tel:${site.phoneNational}`}>{t("footer.helpline", { phone: site.phoneNationalDisplay })}</a>
            </p>
            <p className="site-footer__copy">
              <a href={`mailto:${site.emailOffice}`}>{site.emailOffice}</a>
            </p>
            <a
              className="site-footer__facebook"
              href={site.facebook}
              rel="noopener noreferrer"
              target="_blank"
              aria-label={t("footer.facebookLabel")}
            >
              <FacebookIcon />
            </a>
          </div>
        </div>
        <div className="site-footer__logos">
          <a
            className="site-footer__operator"
            href={site.lzs}
            rel="noopener noreferrer"
            target="_blank"
            aria-label={t("footer.lzsLabel", { org: site.address.org })}
          >
            <span>{t("footer.operator")}</span>
            <img src={assets.logo} alt="" width={192} height={192} loading="lazy" decoding="async" />
          </a>
          <a
            className="site-footer__msit site-footer__logo-tile"
            href={site.msit}
            rel="noopener noreferrer"
            target="_blank"
            aria-label={t("footer.msitLabel")}
          >
            <img src={assets.msitLogo} alt="" width={1136} height={432} loading="lazy" decoding="async" />
          </a>
          <HashLink className="logo site-footer__logo-tile" to="#" aria-label={t("nav.logo")}>
            <img className="logo__img" src={assets.programLogo} alt={t("nav.logoAlt")} width={490} height={433} />
          </HashLink>
        </div>
      </div>
      <div className="footer-credit">
        <a
          className="footer-credit__logo"
          href={site.addPattern}
          rel="noopener noreferrer"
          target="_blank"
          aria-label={t("footer.addPatternLabel")}
        >
          <img src={assets.addPatternLogo} alt="" width={40} height={40} loading="lazy" decoding="async" />
        </a>
        <p>
          {t("footer.credits")}{" "}
          <a href={site.addPattern} rel="noopener noreferrer" target="_blank">
            {t("footer.addPattern")}
          </a>
          {" · "}
          {t("footer.stock")}{" "}
          <a href={site.pixabay} rel="noopener noreferrer" target="_blank">
            pixabay.com
          </a>
        </p>
      </div>
    </footer>
  );
}
