import classes from "./MySkillsPage.module.css";
import BasicCoverDiv from "../DRYComponents/BasicCoverDiv.jsx";
import { Box, Grid } from "@mui/material";

const MySkillsPage = () => {
  return (
    <>
      <BasicCoverDiv direction="column">
        <Grid item sm="12" lg="12" className={classes.leftSideGrid}>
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
        <Grid item sm="12" lg="12" className={classes.rightSideGrid}>
          <Box className={classes.upperDisplaySection}> </Box>
          <Box className={classes.lowerDisplaySection}> </Box>
        </Grid>
      </BasicCoverDiv>
    </>
  );
};

export default MySkillsPage;
