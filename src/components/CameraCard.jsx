import { Link } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';

function CameraCard({ camera }) {
  return (
    <div className="card">
      <h3>{camera.name}</h3>
      <p>Пам'ять: {camera.memory} МБ</p>
      <p>Зум: {camera.zoom}x</p>
      <p>Ціна: ${camera.price}</p>
      <Link to={`/catalog/${camera.id}`}>
        <PrimaryButton>View more</PrimaryButton>
      </Link>
    </div>
  );
}

export default CameraCard;
