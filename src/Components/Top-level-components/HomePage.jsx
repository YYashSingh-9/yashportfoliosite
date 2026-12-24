import { Grid } from "@mui/material";
import HomePageGrid from "../Additional-helper-components/HomePageGrid";
import AboutPage from "./AboutPage";
import NavigationSection from "./NavigationSection";
import MyWorkPage from "./MyWorkPage";
import MySkillsPage from "./MySkillsPage";

const HomePage = () => {
  return (
    <>
      <Grid
        container
        direction={"column"}
        justifyContent="center"
        alignContent="center"
      >
        <Grid item id="home-section">
          <HomePageGrid />
        </Grid>
        {/* <Grid item id="navsection">
          <NavigationSection />
        </Grid> */}
        <Grid item id="my-skills-section">
          <MySkillsPage />
        </Grid>
        <Grid item id="about-section">
          <AboutPage />
        </Grid>
        <Grid item id="work-section">
          <MyWorkPage />
        </Grid>
      </Grid>
    </>
  );
};
export default HomePage;
