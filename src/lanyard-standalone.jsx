// Monta el gafete 3D en cualquier elemento del sitio estático.
// Devuelve { root, update(props) } para reajustar tamaño y posición al cambiar la pantalla.
import { createRoot } from 'react-dom/client';
import Lanyard from './components/Lanyard/Lanyard.jsx';
import { buildFront, buildBack, buildStrap } from './components/badgeTextures.js';

export async function mountBadge(el, { photo, backPhoto, photoFocus = {}, pass = false, strapWord, ...props } = {}) {
  const [frontImage, backImage, strapImage] = await Promise.all([buildFront(photo, { pass, ...photoFocus }), buildBack(backPhoto), buildStrap(strapWord)]);
  const root = createRoot(el);
  let current = props;
  const render = () => root.render(<Lanyard frontImage={frontImage} backImage={backImage} strapImage={strapImage} {...current} />);
  render();
  return {
    root,
    update(next) {
      current = { ...current, ...next };
      render();
    }
  };
}
export { buildFront, buildBack, buildStrap };
