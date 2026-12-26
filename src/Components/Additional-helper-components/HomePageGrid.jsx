import classes from "./HomePageGrid.module.css";
import { Box, Grid, Button } from "@mui/material";
import BasicCoverDiv from "../DRYComponents/BasicCoverDiv";
import zeusPng from "../../assets/sitting_bg.png";
import KeyboardDoubleArrowDownIcon from "@mui/icons-material/KeyboardDoubleArrowDown";
import NavBar from "./NavBar.jsx";
import PageIndicator from "../DRYComponents/PageIndicator.jsx";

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
          <PageIndicator pageNumber="1" />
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
