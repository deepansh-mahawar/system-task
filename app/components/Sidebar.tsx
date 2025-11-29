"use client";

import Image from "next/image";



export const SideBar = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div
        style={{
          background: "#444444",
          display: "flex",
          alignItems: "center",
          padding: "10px",
          borderRadius: "10px",
          gap: "10px",
        }}
      >
        <div
          style={{
            height: "60px",
            width: "60px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "50px",
            background: "#ffffff",
          }}
        >
          <Image src="/avatar.png" alt="avatar" width={50} height={50} />
        </div>
        <div>
          <h3 style={{ fontSize: "16px", color: "white", fontWeight: "bold" }}>
            John Doe
          </h3>
          <p style={{ color: "#ffffffa0", fontSize: "14px" }}>
            Junior Software Engineer
          </p>
        </div>
      </div>
      <ToggleBtn />
      <TemporaryDrawer />
    </div>
  );
};

import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import { Contact } from "./Contact";
import { ToggleBtn } from "./ToggleBtn";

export default function TemporaryDrawer() {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const DrawerList = (
    <Box
      sx={{ width: "fit-content" }}
      role="presentation"
      onClick={toggleDrawer(false)}
    >
      <Contact />
    </Box>
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
        backgroundColor: "#e5e5e5",
        padding: "10px",
        borderRadius: "10px",
      }}
    >
      <h3 style={{ fontSize: "16px", color: "black", fontWeight: "bold" }}>
        Have a Feedback?
      </h3>
      <button
        onClick={toggleDrawer(true)}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          background: "#0070f3",
          color: "white",
          border: "none",
          borderRadius: "6px",
        }}
      >
        We're Listebing!
      </button>
      <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </div>
  );
}
