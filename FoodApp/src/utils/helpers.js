import { BASE_URL } from '../config/api';

export const getImageUrl = (url) => {
  if (!url) return 'https://placehold.co/150x150.png';
  
  if (url.startsWith('http')) {
    // React Native's <Image> cannot render SVG natively. 
    // via.placeholder.com often breaks or returns HTML. 
    // Convert to placehold.co PNG format.
    if (url.includes('via.placeholder.com')) {
      const match = url.match(/\/(\d+x\d+)/);
      const size = match ? match[1] : '400x300';
      const textMatch = url.match(/\?text=(.+)/);
      const text = textMatch ? `?text=${textMatch[1]}` : '';
      return `https://placehold.co/${size}.png${text}`;
    }
    return url;
  }
  
  const cleanUrl = url.startsWith('/') ? url : `/${url}`;
  return `${BASE_URL}${cleanUrl}`;
};
