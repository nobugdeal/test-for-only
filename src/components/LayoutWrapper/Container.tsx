import BottomContainer from "../BottomContainer/BottomContainer";
import CoordNet from "../GuideLines/CoordNet";
import TopContainer from "../TopContainer/TopContainer";
import styles from "./style.module.scss";

export default function LayoutWrapper() {
  return (
    <div className={styles.root}>
      <CoordNet />
      <TopContainer />
      <BottomContainer />
    </div>
  );
}
