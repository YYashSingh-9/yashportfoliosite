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
              I stand out from the crowd because I bring deep work, sharp logic,
              and human psychology together to solve real problems, also with
              design and aesthetical knowledge i bring best of both worlds.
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
