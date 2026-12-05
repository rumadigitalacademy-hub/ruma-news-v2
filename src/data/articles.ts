---
// Advertisement position. Renders NOTHING while ADS.enabled is false (the default).
// Stage 4 adds the real AdSense code. No fake ads, no placeholder publisher IDs.
import { ADS } from '../config/site';
interface Props { position: 'header' | 'in-article' | 'sidebar' | 'footer' }
const { position } = Astro.props;
const active = ADS.enabled && ADS.publisherId.length > 0;
---
{active && <div data-ad-position={position} class="my-4 text-center" aria-label="Advertisement"></div>}
