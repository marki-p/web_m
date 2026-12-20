import { useContext, useState } from 'react';
import { CamerasContext } from '../context/CamerasContext';
import Hero from '../components/Hero';
import CameraCard from '../components/CameraCard';
import PrimaryButton from '../components/PrimaryButton';

function Home() {
  const { cameras } = useContext(CamerasContext);
  const [showMore, setShowMore] = useState(false);

  const displayedCameras = showMore ? cameras : cameras.slice(0, 3);

  return (
    <div>
      <Hero />
      <section>
        <h2 style={{ textAlign: 'center' }}>Популярні фотоапарати</h2>
        <div className="cards-container">
          {displayedCameras.map((camera) => (
            <CameraCard key={camera.id} camera={camera} />
          ))}
        </div>
        <PrimaryButton
          className="view-more-btn"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Show less" : "View more"}
        </PrimaryButton>
      </section>
    </div>
  );
}

export default Home;
