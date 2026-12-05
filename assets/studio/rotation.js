const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
for (const tile of document.querySelectorAll('.studio-tile')) {
  const frames = [...tile.querySelectorAll('figure')];
  const toggle = tile.querySelector('.play-toggle');
  let index = 0;
  let playing = !motionPreference.matches;
  let visible = false;
  let timer;
  function schedule() {
    clearTimeout(timer);
    const video = frames[index].querySelector('video');
    toggle.textContent = playing ? 'Pause' : 'Play';
    if (!playing || !visible || document.hidden) {
      video?.pause();
      return;
    }
    if (video) video.play().catch(() => {});
    const delay = video && Number.isFinite(video.duration)
      ? Math.max(1000, (video.duration - video.currentTime) * 1000 + 150)
      : Number(tile.dataset.interval);
    timer = setTimeout(() => advance(1), delay);
  }
  function advance(direction) {
    const oldVideo = frames[index].querySelector('video');
    if (oldVideo) { oldVideo.pause(); oldVideo.currentTime = 0; }
    frames[index].hidden = true;
    index = (index + direction + frames.length) % frames.length;
    frames[index].hidden = false;
    tile.querySelector('.studio-number').textContent = index + 1;
    tile.querySelector('.studio-label').textContent = frames[index].dataset.label;
    schedule();
  }
  for (const button of tile.querySelectorAll('[data-step]')) {
    button.onclick = () => { playing = false; advance(Number(button.dataset.step)); };
  }
  toggle.onclick = () => { playing = !playing; schedule(); };
  tile.querySelector('.studio-controls').hidden = false;
  for (const video of tile.querySelectorAll('video')) {
    video.addEventListener('loadedmetadata', () => { if (frames[index].contains(video)) schedule(); });
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(tile);
  document.addEventListener('visibilitychange', schedule);
  motionPreference.addEventListener('change', () => { if (motionPreference.matches) { playing = false; schedule(); } });
  schedule();
}
