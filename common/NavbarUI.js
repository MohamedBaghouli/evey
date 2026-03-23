import { useQuery } from "@apollo/client";
import CloseIcon from "@mui/icons-material/Close";
import { Button, IconButton, Tooltip, Box, Typography } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import cx from "classnames";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

import UserMenu from "/components/Menu/userMenu";
import { GET_MY_USER } from "/graphql/users";

import { mainNavbarLinks } from "./config";
import ContainerUI from "./ContainerUI";
import LogoIcon from "./icons/logo.svg";
import LogoDarkIcon from "./icons/logoDark.svg";
import MenuIcon from "./icons/menu.svg";
import MenuDIcon from "./icons/menuD.svg";
import GooglePlayIcon from "./icons/googlePlay.svg";
import IOSAppIcon from "./icons/ios-app.svg";
import ExitIcon from "./icons/exit.svg";



const noNavPaths = ["/payment/success", "/payment/fail"];

if (typeof window !== "undefined") {
  // eslint-disable-next-line no-inner-declarations
  function isEmbededBrowser() {
    if (typeof window == "undefined") return false;
    var ua = navigator.userAgent || navigator.vendor || window.opera || "";
    return ua.indexOf("FBAN") > -1 || ua.indexOf("FBAV") > -1;
  }
  const isAndroid = typeof window !== "undefined" ? navigator.userAgent.toLowerCase().indexOf("android") > -1 : false;
  const isIOS = typeof window !== "undefined" ? navigator.userAgent.match(/(iPhone|iPod|iPad)/g) : false;

  const isEmbeded = isEmbededBrowser();

  window.onload = function () {
    //alert("isEmbeded: "+ isEmbeded);
    const mobileFallback = window.location.href;
    const appIntent = mobileFallback.replace("https", "intent").replace("http", "intent");
    const appAndroid = `${appIntent}#Intent;scheme=http;package=com.android.chrome;end`; //appIntent; com.apple.mobilesafari
    const appIOS = `${appIntent}#Intent;scheme=http;package=com.apple.mobilesafari;end`;

    if (isEmbeded && isAndroid) {
      //alert("appAndroid: "+appAndroid);
      window.location = appAndroid;
      //console.log("isAndroid && isEmbeded");
      window.setTimeout(function () {
        window.location = appAndroid;
      }, 100);
    }

    if (isEmbeded && isIOS) {
      //alert("isIOS: "+isIOS);
      window.location = appIOS;
      //console.log("isAndroid && isEmbeded");
      window.setTimeout(function () {
        window.location = appIOS;
      }, 100);
    }

    function killPopup() {
      window.removeEventListener("pagehide", killPopup);
    }

    window.addEventListener("pagehide", killPopup);
  };
}

const NavbarUIUser = ({ user, userData, setMenuUserEl, onCeateAccount, onCeateEvent, isCustomOrg }) => {
  const userLogo = userData?.getMyUser?.avatar?.url || userData?.getMyUser?.links?.avatar;

  return (
    <>
      {user?.isLoggedIn && (
        <div className="NavbarUI__user">
          {!isCustomOrg && (
            <div className="NavbarUI__user__event">
              <Button variant="contained" onClick={() => onCeateEvent()}>
                Create event
              </Button>
            </div>
          )}

          <div className="NavbarUI__user__connected" onClick={(e) => setMenuUserEl(e.currentTarget)}>
            {userLogo && (
              <div className="__avatar">
                <img src={userLogo} alt="" height="100" />
              </div>
            )}
            {!userLogo && <div className="__avatar __empty">U</div>}
          </div>
        </div>
      )}

      {!user?.isLoggedIn && (
        <div className="NavbarUI__user __guest">
          <div className="NavbarUI__user__auth">
            <Button variant="text" onClick={() => onCeateAccount(true)}>
              Login
            </Button>
            <div className="NavbarUI__user__sep"> </div>
            <Button variant="text" onClick={() => onCeateAccount()}>
              Register
            </Button>
          </div>
          {!isCustomOrg && (
            <Button variant="contained" onClick={() => onCeateEvent()}>
              Create event
            </Button>
          )}
        </div>
      )}
    </>
  );
};

const NavbarUI = ({ user, ...props }) => {
  const router = useRouter();
  const pathname = router.pathname;
  const isMobile = useMediaQuery("(max-width:980px)");
  const isUserLogged = !!user?.isLoggedIn;
  const iosAppLink ="https://apps.apple.com/fr/app/evey-live/id6474503525";
  const androidAppLink= "https://play.google.com/store/apps/details?id=evey.live.evey_flutter_app";

  const [openMobile, setOpenMobile] = useState(false);
  const [showInstallAppSection, setShowInstallAppSection] = useState(true);
  const [isAndroid, setIsAndroid] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [menuUserEl, setMenuUserEl] = useState(null);
  const { data: userData } = useQuery(GET_MY_USER, {
    skip: !user?.isLoggedIn,
    context: {
      headers: {
        authorization: `Bearer ${user?.jwt || null}`,
      },
    },
  });
  //console.log("router: ", router)
  const onLogoutUser = () => {
    setMenuUserEl(null);
    router.push(`/auth/logout${pathname?.startsWith("/c/") ? `?fromOrg=${router?.query?.organization}` : ""}`);
  };

  let isWhite = !!pathname?.startsWith("/pages/");
  let withFakeHeader = !!pathname?.startsWith("/pages/");
  let noNavbarRender = false;
  let isCustomOrg = false;

  const onCeateAccount = (isLogin) => {
    const fromOrg = `${pathname?.startsWith("/c/") ? `?fromOrg=${router?.query?.organization}` : ""}`;
    setOpenMobile(false);
    if (isLogin){
      router.push(`/auth/login${fromOrg}`);
    } else{
      router.push(`/auth/register${fromOrg}`);
    }
    
  };

  const onCeateEvent = () => {
    const fromOrg = `${router?.pathname?.startsWith("/c/") ? `?fromOrg=${router?.query?.organization}` : ""}`;
    setOpenMobile(false);
    if (isUserLogged) return router.push("/profile/my-organization");
    router.push(`/auth/login${fromOrg}`);
  };

  const linksList = mainNavbarLinks.map((l) => {
    const isActive = l.url === pathname;
    if (isActive) {
      isWhite = l.isWhite;
      withFakeHeader = l.withFake;
      noNavbarRender = l.noNavbarRender;
      isCustomOrg = l.isCustomOrg;
    }

    return { ...l, isActive };
  });

  useEffect(() => {
    if (isMobile || !openMobile) return;
    setOpenMobile(false);
  }, [isMobile]);

  useEffect(() => {
    setOpenMobile(false);
  }, [pathname]);

  useEffect(() => {
    setIsAndroid(navigator.userAgent.toLowerCase().indexOf("android") > -1);
    setIsIOS(typeof window !== "undefined" && !window.MSStream && /iPad|iPhone|iPod/.test(navigator.userAgent))
  }, []);

  if (noNavbarRender) return null;

  return (
    <div
      className={cx("NavbarUI custom-background-selector", {
        __white: isWhite,
        __fake: withFakeHeader,
        __mobile: isMobile,
      })}
    >
    {isMobile && (isIOS||isAndroid) && (
      <div className="NavbarUI__install__mobile">
          {showInstallAppSection && (
            <Box className="InstallAppBox">
              <Typography className="__description">
                <span className="__title">
                  Get the full experience on the app
                </span>
                <span className="__subtitle">
                  Never miss an event with evey app
                </span>
              </Typography>
              <Link
                href={isIOS ? iosAppLink : androidAppLink }
              >
                <a target="_blank">
                  <Button className="__installAction">
                    {isIOS ? <IOSAppIcon/> : <GooglePlayIcon />}
                  </Button>
                </a>
              </Link>
              <Tooltip title="skip">
                <IconButton
                    className="__exit"
                    onClick={() => setShowInstallAppSection(false)}
                >
                  <ExitIcon />
                </IconButton>
              </Tooltip>
            </Box>
          )}
        </div>
      )}
      {!noNavPaths.includes(router?.route) && (
        <ContainerUI>          
          
          <div className="NavbarUI__inner">
            <div className="NavbarUI__logo">
              {!isCustomOrg && (
                <Link href="/">
                  <a>
                    {isWhite && <LogoDarkIcon />}
                    {!isWhite && <LogoIcon />}
                  </a>
                </Link>
              )}
            </div>

            <div className={cx("NavbarUI__links", { __open: openMobile })}>
              {!isCustomOrg && (
                <>
                  <div className="NavbarUI__links__logo">
                    <Link href="/">
                      <a>
                        <LogoDarkIcon />
                      </a>
                    </Link>
                  </div>
                  <nav className="NavbarUI__nav">
                    {linksList
                      .filter((link) => !!link.isMain)
                      .map((link, idx) => (
                        <Link key={idx} href={link.url}>
                          <a
                            className={cx("__link custom-text-selector custom-menu-top-label", {
                              __active: link.isActive,
                              "hide-on-mobile-app": link.hideOnMobileApp,
                            })}
                            target={link?.target}
                          >
                            {link.label}
                          </a>
                        </Link>
                      ))}
                  </nav>
                </>
              )}
              {!isMobile && (
                <NavbarUIUser
                  isCustomOrg={isCustomOrg}
                  user={user}
                  userData={userData}
                  setMenuUserEl={setMenuUserEl}
                  onCeateAccount={onCeateAccount}
                  onCeateEvent={onCeateEvent}
                />
              )}

              {isMobile && (
                <div className="NavbarUI__user__mobile">
                  {!isUserLogged && (
                    <div className="NavbarUI__user__mobile__auth custom-text-selector custom-auth-menu-selector">
                      <Button variant="text" onClick={() => onCeateAccount(true)}>
                        Login
                      </Button>
                      <Button variant="text" onClick={() => onCeateAccount()}>
                        Register
                      </Button>
                    </div>
                  )}

                  {!isCustomOrg && (
                    <Button variant="contained" onClick={() => onCeateEvent()}>
                      Create event
                    </Button>
                  )}
                </div>
              )}

              <div className="NavbarUI__closeMobile" onClick={() => setOpenMobile(false)}>
                <ContainerUI>
                  <CloseIcon />
                </ContainerUI>
              </div>
            </div>

            {isMobile && (
              <NavbarUIUser user={user} userData={userData} setMenuUserEl={setMenuUserEl} onCeateAccount={onCeateAccount} onCeateEvent={onCeateEvent} />
            )}

            <div className="NavbarUI__openMobile" onClick={() => setOpenMobile(true)}>
              {isWhite && <MenuIcon />}
              {!isWhite && <MenuDIcon />}
            </div>
          </div>
        </ContainerUI>
      )}

      <UserMenu
        open={Boolean(menuUserEl)}
        anchorEl={menuUserEl}
        onClose={() => setMenuUserEl(null)}
        handler={onLogoutUser}
        // ...
        user={user}
        userData={userData}
        dTheme={false}
      />
    </div>
  );
};

export default NavbarUI;
