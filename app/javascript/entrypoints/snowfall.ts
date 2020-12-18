import '../styles/snowfall.scss';

const MAX_FLAKES = 250;
const REFERENCE_AREA = 1920 * 1080;

const randomRange = (min: number, max: number): number =>
  min + Math.random() * (max - min);

const initSnowfall = (): void => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const container = document.createElement('div');
  container.classList.add('snowfall');
  container.setAttribute('aria-hidden', 'true');

  const count = Math.min(
    Math.floor((MAX_FLAKES * screen.width * screen.height) / REFERENCE_AREA),
    MAX_FLAKES,
  );

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const flake = document.createElement('div');
    flake.classList.add('snowflake');

    const duration = randomRange(8, 16);
    flake.style.setProperty(
      '--flake-left',
      `${randomRange(0, 100).toFixed(2)}%`,
    );
    flake.style.setProperty(
      '--flake-top',
      `${randomRange(-20, -5).toFixed(2)}%`,
    );
    flake.style.setProperty(
      '--flake-size',
      `${Math.round(randomRange(8, 20))}px`,
    );
    flake.style.setProperty('--flake-duration', `${duration.toFixed(2)}s`);
    flake.style.setProperty(
      '--flake-delay',
      `${(-randomRange(0, duration)).toFixed(2)}s`,
    );
    flake.style.setProperty(
      '--flake-drift',
      `${randomRange(-2, 2).toFixed(2)}vw`,
    );

    fragment.appendChild(flake);
  }

  container.appendChild(fragment);
  document.body.appendChild(container);
};

if (['interactive', 'complete'].includes(document.readyState)) {
  initSnowfall();
} else {
  document.addEventListener('DOMContentLoaded', initSnowfall, { once: true });
}
