import sketch from './assets/rear.png';

export default function GirlSketch({ small = false }) {
  return (
    <img
      className={`girl-sketch${small ? ' girl-sketch-small' : ''}`}
      src={sketch}
      alt="AI generated profile illustration"
      draggable="false"
    />
  );
}
