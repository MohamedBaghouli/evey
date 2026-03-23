import { useQuery } from "@apollo/client";
import ReorderIcon from "@mui/icons-material/Reorder";
import { Drawer, Typography, useMediaQuery } from "@mui/material";
import cx from "classnames";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useState } from "react";

import ExploreHelpCenter from "/components/ExploreHelpCenter";
import { GET_MY_USER } from "/graphql/users";
import useLayout from "/hooks/useLayout";
import useUser from "/hooks/useUser";

import { SidebarDataCustomOrg } from "./config";

const DivContainer = ({ children }) => (
  <div className="sidenav ProfileSidebar">{children}</div>
);
const DrawerContainer = ({ open, onOpen, onClose, children }) => {
  return (
    <>
      {!open && (
        <div className="ProfileSidebarDrawerOpen">
          <div onClick={() => onOpen()}>
            <ReorderIcon />
          </div>
        </div>
      )}
      <Drawer
        className="sidenav ProfileSidebar Drawer"
        anchor="left"
        open={open}
      >
        <a href="#" className="closebtn" onClick={() => onClose()}>
          &times;
        </a>

        {children}
      </Drawer>
    </>
  );
};

const ProfileSidebarCustomOrg = () => {
  const { user } = useUser();
  const { current } = useLayout();
  const router = useRouter();
  const isMobile = useMediaQuery("(max-width:900px)");
  const ContainerComp = isMobile ? DrawerContainer : DivContainer;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const onOpenSidebar = () => {
    setDrawerOpen(true);
  };
  const onCloseSidebar = () => {
    setDrawerOpen(false);
  };

  const { data: userData } = useQuery(GET_MY_USER, {
    skip: !user?.isLoggedIn,
    context: {
      headers: {
        authorization: `Bearer ${user?.jwt || null}`,
      },
    },
  });

  const userLogo =
    userData?.getMyUser?.avatar?.url || userData?.getMyUser?.links?.avatar;

  return (
    <ContainerComp
      open={drawerOpen}
      onOpen={onOpenSidebar}
      onClose={onCloseSidebar}
    >
      <div className="sidebar_content">
        <div className="user_card">
          <div className="sidebar_picture_profile">
            {userLogo ? (
              <img src={userLogo} alt="" height="100" />
            ) : (
              <Image
                src="/light_ic_person.svg"
                alt=""
                width="35px"
                height="45px"
              />
            )}
          </div>
          <div className="user_details">
            <Typography noWrap className="user_name">
              {user?.fullName || userData?.getMyUser?.fullName}
            </Typography>
            <Typography noWrap className="user_position">
              {user?.email}
            </Typography>
          </div>
        </div>
        <div className="links">
          {SidebarDataCustomOrg?.map((l, idx) => (
            <Link key={"label-menue-key-" + idx} href={l.link(router)}>
              <a
                className={cx("link", {
                  __active: l.link(router) === current,
                })}
                onClick={onCloseSidebar}
              >
                <div className="icon">{l.icon}</div>
                <div className="title">{l.title}</div>
              </a>
            </Link>
          ))}
        </div>
        <div>
          <ExploreHelpCenter />
        </div>
      </div>
    </ContainerComp>
  );
};

export default ProfileSidebarCustomOrg;
