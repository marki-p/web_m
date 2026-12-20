import { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CamerasContext } from '../context/CamerasContext';
import PrimaryButton from '../components/PrimaryButton';

function Item() {
  const { id } = useParams();
  const { cameras } = useContext(CamerasContext);
  const camera = cameras.find((c) => c.id === id);

  if (!camera) {
    return <p>Товар не знайдено</p>;
  }

  return (
    <>
      <div className="item-details">
        <div className="hero-img">IMAGE</div>
        <div>
          <h1>{camera.name}</h1>
          <p>{camera.description}</p>
          <p>Пам'ять: {camera.memory} МБ</p>
          <p>Зум: {camera.zoom}x</p>
          <p>Ціна: ${camera.price}</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
            <Link to="/catalog">
              <PrimaryButton>Go back</PrimaryButton>
            </Link>
            <PrimaryButton>Add to cart</PrimaryButton>
          </div>
        </div>
      </div>
    </>
  );
}

export default Item;
