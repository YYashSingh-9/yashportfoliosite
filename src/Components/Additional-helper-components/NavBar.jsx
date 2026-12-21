import classes from "./NavBar.module.css";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";

import { Button } from "@mui/material";

const navItems = [
  { title: "Start", linksId: "#home", iconName: "start" },
  { title: "what i do", linksId: "", iconName: "services" },
  { title: " my work", linksId: "#work", iconName: "work" },
  { title: "Know me", linksId: "#about", iconName: "about" },
  { title: "let's talk", linksId: "", iconName: "contact" },
];
const NavBar = () => {
  return (
    <>
      <Toolbar variant="dense" className={classes.parentBar}>
        <Box className={classes.childBar}>
          <span style={{ marginRight: "auto" }} className={classes.nameTag}>
            <p>Yash | India</p>
          </span>
          {navItems.map((el) => {
            return (
              <Box className={classes.navItemParent_cover}>
                <Box className={classes.navItemChild_cover}>
                  <Button href={el.linksId} className={classes.navBtn}>
                    <span className={classes.btnText}>
                      <p>{el.title} </p>
                      {el.iconName === "start"}
                      {el.iconName === "nav"}
                      {el.iconName === "services"}
                      {el.iconName === "work"}
                      {el.iconName === "about"}
                      {el.iconName === "contact"}
                    </span>
                  </Button>
                </Box>
              </Box>
            );
          })}
        </Box>
        {/* <Box className={classes.navBG_img}>
          <img src={nav_BG} />
        </Box> */}
      </Toolbar>
    </>
  );
};

export default NavBar;
