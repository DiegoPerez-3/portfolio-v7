import { monogramContours } from '../assets/monogram';

export default function Monogram() {
  return (
    <svg viewBox="187 168 884 937" width="0.944em" height="1em" aria-hidden="true" focusable="false">
      <path fill="currentColor" fillRule="evenodd" d={monogramContours.join(' ')} />
    </svg>
  );
}
