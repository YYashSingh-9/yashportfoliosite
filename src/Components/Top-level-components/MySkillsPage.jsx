import classes from "./MySkillsPage.module.css";
import BasicCoverDiv from "../DRYComponents/BasicCoverDiv.jsx";
import { Box, Grid } from "@mui/material";

const MySkillsPage = () => {
  return (
    <>
      <BasicCoverDiv direction="row">
        <Grid item className={classes.leftSideGrid}>
          <Box className={classes.headingPart}>
            <h2>my skills</h2>
          </Box>
          <Box className={classes.subHeadingPart}>
            <p>
              xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
              xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
              xxxxxxxxxxxxxxxxxxxxxxxxxxxx
            </p>
          </Box>
        </Grid>
        <Box className={classes.midLine_two}> </Box>
        <Grid item className={classes.rightSideGrid}>
          <Box className={classes.upperDisplaySection}>
            <p>
              xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
              xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
              xxxxxxxxxxxxxxxxxxxxxxxxxxxx
            </p>{" "}
          </Box>
          <Box className={classes.lowerDisplaySection}>
            <p>
              xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
              xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
              xxxxxxxxxxxxxxxxxxxxxxxxxxxx
            </p>{" "}
          </Box>
        </Grid>
      </BasicCoverDiv>
    </>
  );
};

export default MySkillsPage;
