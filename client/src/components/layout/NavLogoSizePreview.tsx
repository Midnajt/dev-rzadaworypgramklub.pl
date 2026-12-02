import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { type NavLogoSize, useNavLogoSize } from "@/lib/nav-logo-size";

const OPTIONS: NavLogoSize[] = ["sm", "md", "lg"];

const LABEL_KEYS: Record<NavLogoSize, "nav.logoSizeS" | "nav.logoSizeM" | "nav.logoSizeL"> = {
  sm: "nav.logoSizeS",
  md: "nav.logoSizeM",
  lg: "nav.logoSizeL",
};

export function NavLogoSizePreview() {
  const { t } = useTranslation();
  const { size, setSize } = useNavLogoSize();

  return (
    <div className="logo-size-preview" role="toolbar" aria-label={t("nav.logoSizePreview")}>
      <p className="logo-size-preview__label">{t("nav.logoSizePreview")}</p>
      <div className="logo-size-preview__group" role="group" aria-label={t("nav.logoSizeGroup")}>
        {OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            className={cn("logo-size-preview__btn", size === option && "is-active")}
            aria-pressed={size === option}
            onClick={() => setSize(option)}
          >
            {t(LABEL_KEYS[option])}
          </button>
        ))}
      </div>
    </div>
  );
}