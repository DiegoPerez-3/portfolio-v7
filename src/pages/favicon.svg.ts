import { monogramContours, monogramViewBox } from '../assets/monogram';

export function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="14" fill="#090909"/>
    <svg x="4" y="0" width="56" height="64" viewBox="${monogramViewBox}">
      <path fill="#fff8ee" fill-rule="evenodd" d="${monogramContours.join(' ')}"/>
    </svg>
  </svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
