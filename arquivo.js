const video = document.querySelector(".video-fundo");
if (video) {
  video.muted = true;
  video.play().catch(() => {});
}