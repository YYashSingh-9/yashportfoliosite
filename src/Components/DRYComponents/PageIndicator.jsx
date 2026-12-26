import { Box } from "@mui/material";
import classes from "./PageIndicator.module.css";

const PageIndicator = (props) => {
  return (
    <>
      <Box className={classes.prntBox}>
        <h3>{`0${props.pageNumber} / 05`}</h3>
        <hr className={classes.line} />
      </Box>
    </>
  );
};

export default PageIndicator;
