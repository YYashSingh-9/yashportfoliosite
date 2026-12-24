import classes from "./HomePageGrid.module.css";
import { Box, Grid, Button } from "@mui/material";
import BasicCoverDiv from "../DRYComponents/BasicCoverDiv";
import zeusPng from "../../assets/sitting_bg.png";
import KeyboardDoubleArrowDownIcon from "@mui/icons-material/KeyboardDoubleArrowDown";
import TwoFloorDiv from "../DRYComponents/TwoFloorDiv";
import NavBar from "./NavBar.jsx";

const HomePageGrid = () => {
  return (
    <>
      <BasicCoverDiv direction="row">
        <Box>
          <NavBar />
        </Box>

        <Grid className={classes.leftGrid}>
          <Box>
            <p>
              <span className={classes.txt_highlighter}> portfolio</span> of
              Yash
            </p>
          </Box>
          <Box></Box>
          <Box>
            <img src={zeusPng} />
          </Box>
          {/* <Box className={classes.pageIndicator}>

</Box> */}
          <Box>
            <Button href="#my-skills-section" className={classes.btn_base}>
              <KeyboardDoubleArrowDownIcon className={classes.btnicn} />
            </Button>
            <Box className={classes.btn_title}>Scroll</Box>
          </Box>
        </Grid>
      </BasicCoverDiv>
    </>
  );
};

export default HomePageGrid;
