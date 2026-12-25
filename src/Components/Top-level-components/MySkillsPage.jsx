import classes from "./MySkillsPage.module.css";
import BasicCoverDiv from "../DRYComponents/BasicCoverDiv.jsx";
import { Box, Grid } from "@mui/material";
import { useSelector } from "react-redux";

const MySkillsPage = () => {
  const techSkills = useSelector(
    (state) => state.sliceOne.myTechnicalSkills_object,
  );
  const ide_Skills = useSelector((state) => state.sliceOne.myIDE_skills_object);
  const non_techSkills = useSelector(
    (state) => state.sliceOne.myNonTechSkills_object,
  );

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
