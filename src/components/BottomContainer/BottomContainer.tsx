import IntervalsControls from "../TimelineControls/TimelineControls";
import SwiperComponent from "../CarouselBlock/CarouselBlock";
import styles from "./style.module.scss";

export default function BottomContainer() {
  return (
    <div className={styles.root}>
      <SwiperComponent />
      <IntervalsControls tabletHide={true} />
    </div>
  );
}
