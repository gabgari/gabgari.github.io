// Monta el gafete 3D en cualquier elemento (usado por el mockup estático).
import { createRoot } from 'react-dom/client';
import Lanyard from './components/Lanyard/Lanyard.jsx';
import { buildFront, buildBack, buildStrap } from './components/badgeTextures.js';

export async function mountBadge(el, { photo, backPhoto, photoFocus = {}, pass = false, strapWord, ...props } = {}) {
  const [frontImage, backImage, strapImage] = await Promise.all([buildFront(photo, { pass, ...photoFocus }), buildBack(backPhoto), buildStrap(strapWord)]);
  const root = createRoot(el);
  root.render(<Lanyard frontImage={frontImage} backImage={backImage} strapImage={strapImage} {...props} />);
  return root;
}
export { buildFront, buildBack, buildStrap };
