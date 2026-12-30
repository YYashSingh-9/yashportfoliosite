import classes from "./AboutPage.module.css";
import ModalDialog from "../DRYComponents/ModalDialog";
import BasicCoverDiv from "../DRYComponents/BasicCoverDiv";
import AboutSectionButton from "../DRYComponents/AboutSectionButton";
import { useDispatch, useSelector } from "react-redux";
import { sliceActions } from "../../Store/sliceOne";
import boystanding from "../../assets/aboutImg.png";
import { Box } from "@mui/material";
import PageIndicator from "../DRYComponents/PageIndicator.jsx";

const AboutPage = () => {
  const aboutPage_Data = useSelector((state) => state.sliceOne.aboutPageInfo);
  const viewdAboutSection = useSelector(
    (state) => state.sliceOne.viewdAboutSection,
  );
  const modalState = useSelector(
    (state) => state.sliceOne.aboutSection_Modal_state,
  );
  const dispatch = useDispatch();
  const clickevent = (obj) => {
    dispatch(sliceActions.toggle_AboutPageModal(obj));
  };
  return (
    <>
      <BasicCoverDiv direction={"column"}>
        <Box className={classes.parentLayer}>
          <Box className={classes.firstLayer}>
            <Box className={classes.subHeading}>
              <h2>About me</h2>
              <p>
                {" "}
                No conventional route. Just ideas turned into reality, lessons
                learned firsthand, and work that speaks for itself.
              </p>
            </Box>
            <AboutSectionButton
              pageInfo={aboutPage_Data[0]}
              clickFn={clickevent}
            />
            <AboutSectionButton
              pageInfo={aboutPage_Data[1]}
              clickFn={clickevent}
            />
            <AboutSectionButton
              pageInfo={aboutPage_Data[2]}
              clickFn={clickevent}
            />
            <AboutSectionButton
              pageInfo={aboutPage_Data[3]}
              clickFn={clickevent}
            />
            <PageIndicator pageNumber="4" />
          </Box>
          <Box className={classes.secondLayer}>
            <Box></Box>
            <Box>
              <img src={boystanding} />
            </Box>
          </Box>
          <ModalDialog
            open={modalState}
            onClose={clickevent}
            dialogInfo={viewdAboutSection}
          />
        </Box>
      </BasicCoverDiv>
    </>
  );
};

export default AboutPage;
