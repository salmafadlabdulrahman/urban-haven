"use client";

import Image from "next/image";
import logo from "../../../public/logo.svg";
import "../styles/navbar.css";
import { useState } from "react";
import {
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const Navbar = () => {
  const [state, setState] = useState({
    top: false,
  });

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const list = (anchor) => (
    <Box
      sx={{
        width: anchor === "top",
        backgroundColor: "black",
        color: "white",
      }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <List>
        {["Facilities", "About", "Listings", "Contact Agent"].map(
          (text, index) => (
            <ListItem key={text} disablePadding>
              <ListItemButton>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          )
        )}
      </List>
    </Box>
  );

  return (
    <nav>
      <Image
        src={logo}
        alt="the logo of urban haven"
        width={150}
        height={100}
        className="logo"
      />

      <ul>
        <li>Facilities</li>
        <li>About</li>
        <li>Listings</li>
      </ul>

      <button className="contact-btn">Contact Agent</button>

      <div key={"top"} className="drawer">
        <Button onClick={toggleDrawer("top", true)}>
          <MenuIcon sx={{ color: "white", fontSize: "2em" }} />
        </Button>
        <Drawer
          anchor={"top"}
          open={state["top"]}
          onClose={toggleDrawer("top", false)}
          slotProps={{
            paper: {
              sx: {
                backgroundColor: "black",
                color: "white",
                width: "80%",
                margin: "0 auto",
                mt: "80px",
                borderRadius: "10px",
              },
            },
          }}
        >
          {list("top")}
        </Drawer>
      </div>
    </nav>
  );
};

export default Navbar;
