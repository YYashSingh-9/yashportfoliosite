import classes from "./MySkillsPage.module.css";
import BasicCoverDiv from "../DRYComponents/BasicCoverDiv.jsx";
import { Box, Grid } from "@mui/material";
import { useSelector } from "react-redux";
import PageIndicator from "../DRYComponents/PageIndicator.jsx";

// Helper component.//
const ListItem = (props) => {
  let item_key = String(props.title.charAt(0) + props.key);
  return (
    <>
      <li key={item_key} className={classes.list_item}>
        {props.title}
      </li>
    </>
  );
};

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
          <Box className={classes.pgNum_Part}>
            <PageIndicator pageNumber="2" />
          </Box>
        </Grid>
        <Box className={classes.midLine_two}> </Box>
        <Grid item className={classes.rightSideGrid}>
          <Box className={classes.upperDisplaySection}>
            <Box className={classes.upper_leftSection}>
              <ul>
                <li className={classes.subtitle}>Tech skills</li>
                <hr />
                {techSkills.map((el, i) => {
                  return <ListItem title={el.title} key={i} />;
                })}
              </ul>
            </Box>
            <Box className={classes.upper_midSection}>
              <ul>
                <li className={classes.subtitle}>IDE skills</li>
                <hr />
                {ide_Skills.map((el, i) => {
                  return <ListItem title={el.title} key={i} />;
                })}
              </ul>
            </Box>
            <Box className={classes.upper_rightSection}>
              <ul>
                <li className={classes.subtitle}>non technical skills</li>
                <hr />
                {non_techSkills.map((el, i) => {
                  return <ListItem title={el.title} key={i} />;
                })}
              </ul>
            </Box>
          </Box>
          <Box className={classes.lowerDisplaySection}></Box>
        </Grid>
      </BasicCoverDiv>
    </>
  );
};

export default MySkillsPage;
