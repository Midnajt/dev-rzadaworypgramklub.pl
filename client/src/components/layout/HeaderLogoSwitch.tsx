import { useEffect, useRef, useState } from "react";
import { FiCode } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { setHeaderLzs, useHeaderLzs } from "@/lib/header-lzs";
import { LOGO_SCALE_STEPS, setHeaderLogoScale, useHeaderLogoScale, type LogoScaleStep } from "@/lib/header-logo-scale";
import { cn } from "@/lib/utils";

export function HeaderLogoSwitch() {
  const { t } = useTranslation();
  const show = useHeaderLzs();
  const scaleStep = useHeaderLogoScale();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("logo-switch", open && "is-open")}>
      <div className="logo-switch__slide">
        <button
          ref={toggleRef}
          type="button"
          className="logo-switch__toggle"
          aria-expanded={open}
          aria-controls="logo-switch-panel"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? t("logoSwitch.close") : t("logoSwitch.open")}</span>
          <FiCode aria-hidden="true" />
        </button>
        <div id="logo-switch-panel" className="logo-switch__panel" inert={open ? undefined : true}>
          <div className="logo-switch__row">
            <p className="logo-switch__title">{t("logoSwitch.title")}</p>
            <div className="logo-switch__options" role="group" aria-label={t("logoSwitch.title")}>
              <button
                type="button"
                className={cn("logo-switch__option", show && "is-active")}
                tabIndex={open ? 0 : -1}
                aria-pressed={show}
                onClick={() => setHeaderLzs(true)}
              >
                {t("logoSwitch.on")}
              </button>
              <button
                type="button"
                className={cn("logo-switch__option", !show && "is-active")}
                tabIndex={open ? 0 : -1}
                aria-pressed={!show}
                onClick={() => setHeaderLzs(false)}
              >
                {t("logoSwitch.off")}
              </button>
            </div>
          </div>
          <div className="logo-switch__row">
            <p className="logo-switch__title">{t("logoSwitch.size")}</p>
            <div className="logo-switch__options" role="group" aria-label={t("logoSwitch.size")}>
              {LOGO_SCALE_STEPS.map((scale, index) => {
                const step = index as LogoScaleStep;
                return (
                  <button
                    key={scale}
                    type="button"
                    className={cn("logo-switch__option logo-switch__option--size", scaleStep === step && "is-active")}
                    tabIndex={open ? 0 : -1}
                    aria-pressed={scaleStep === step}
                    onClick={() => setHeaderLogoScale(step)}
                  >
                    {t("logoSwitch.sizeOption", { percent: 100 + index * 5 })}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
