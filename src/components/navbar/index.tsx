import AnimatedList from "../../components/animatedList";
import MenuToggle from "../../components/menuToggle";
import LanguageSwitcher from "./languageSwitcher";
import clsx from "clsx";
import { easeIn, motion, useScroll, useTransform } from "framer-motion";
import { useContext, useState } from "react";
import { ConfigContext } from "../../utils/configContext";
import { useLanguage } from "../../utils/useLanguage";
import ThemeSwitcher from "./themeSwitcher";

function Navbar() {
  const {
    name,
    logo,
    showThemeSwitch,
    topNavbar,
    googlePlayLink,
    appStoreLink,
  } = useContext(ConfigContext)!;

  const { t } = useLanguage();

  const [isMobileNavVisible, setIsMobileNavVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1 / 3], [0, 12], {
    ease: easeIn,
  });
  const width = useTransform(scrollYProgress, [0, 1 / 3], ["100%", "80%"], {
    ease: easeIn,
  });
  const opacity = useTransform(scrollYProgress, [0, 1 / 3], [0, 1], {
    ease: easeIn,
  });

  return (
    <motion.nav
      className="opacity-0 max-w-screen-lg mx-auto sticky top-0 z-50"
      animate={{ opacity: 1 }}
    >
      <motion.div
        style={{
          width:
            isMobileNavVisible || topNavbar.disableWidthAnimation
              ? "100%"
              : width,
          translateY: isMobileNavVisible ? 0 : y,
        }}
        className="will-change-[width,transform] transition-all mx-auto navbar relative px-4 max-md:!w-full"
      >
        <motion.div
          style={{ opacity: isMobileNavVisible ? 1 : opacity }}
          className={clsx(
            "will-change-[border-radius,opacity] transition-all z-[-1] rounded-full absolute left-0 right-0 top-0 bottom-0 bg-base-100 shadow-xl",
            {
              "rounded-none": isMobileNavVisible,
            }
          )}
        />
        <div className="navbar-start">
          <a href="/" className="flex items-center">
            <img className="h-16" src={logo} alt="logo" />
            <span className="font-bold mx-1 md:text-lg">{name}</span>
          </a>
        </div>
        <div className="navbar-end md:hidden">
          <LanguageSwitcher />
          {showThemeSwitch && <ThemeSwitcher />}
          <MenuToggle
            toggle={() => setIsMobileNavVisible((current) => !current)}
            isOpen={isMobileNavVisible}
          />
        </div>
        <div className="navbar-end hidden font-semibold md:flex">
          <ul className="flex gap-4 px-1 items-center">
            {showThemeSwitch && <ThemeSwitcher />}
            <li>
              <a
                className="text-sm whitespace-nowrap link link-hover"
                href="/#features"
              >
                {t.nav.features}
              </a>
            </li>
            <li>
              <a
                className="text-sm whitespace-nowrap link link-hover"
                href="/#how-it-works"
              >
                {t.nav.howItWorks}
              </a>
            </li>
            <li>
              <a
                className="text-sm whitespace-nowrap link link-hover"
                href="/#pricing"
              >
                {t.nav.pricing}
              </a>
            </li>
            <li>
              <a
                className="text-sm whitespace-nowrap link link-hover"
                href="/#faq"
              >
                {t.nav.faq}
              </a>
            </li>
            <LanguageSwitcher />
          </ul>
          {topNavbar.cta && (
            <a href="/app" className="ml-3 btn btn-primary btn-outline py-4">
              {t.nav.cta}
            </a>
          )}
        </div>
      </motion.div>
      <AnimatedList
        listKey="mobile-navbar"
        listClassName="absolute bg-base-100 top-20 shadow-lg rounded-b-lg w-full px-4 flex flex-col gap-2 md:hidden"
        isVisible={isMobileNavVisible}
      >
        <motion.a
          className="btn btn-ghost w-full"
          href="/#features"
          variants={{
            show: { x: 0 },
            hidden: { x: "-100%" },
          }}
        >
          {t.nav.features}
        </motion.a>
        <motion.a
          className="btn btn-ghost w-full"
          href="/#how-it-works"
          variants={{
            show: { x: 0 },
            hidden: { x: "-100%" },
          }}
        >
          {t.nav.howItWorks}
        </motion.a>
        <motion.a
          className="btn btn-ghost w-full"
          href="/#pricing"
          variants={{
            show: { x: 0 },
            hidden: { x: "-100%" },
          }}
        >
          {t.nav.pricing}
        </motion.a>
        <motion.a
          className="btn btn-ghost w-full"
          href="/#faq"
          variants={{
            show: { x: 0 },
            hidden: { x: "-100%" },
          }}
        >
          {t.nav.faq}
        </motion.a>
        <motion.ul
          variants={{
            show: { opacity: 1, y: 0 },
            hidden: { opacity: 0, y: "100%" },
          }}
          className="menu menu-horizontal justify-center py-0 px-1"
        >
          {googlePlayLink && (
            <li className="mb-2">
              <a href={googlePlayLink} target="_blank">
                <img className="h-12" src="/stores/google-play.svg" />
              </a>
            </li>
          )}
          {appStoreLink && (
            <li className="mb-2">
              <a href={appStoreLink} target="_blank">
                <img className="h-12" src="/stores/app-store.svg" />
              </a>
            </li>
          )}
        </motion.ul>
      </AnimatedList>
    </motion.nav>
  );
}

export default Navbar;
