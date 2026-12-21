const botaoPlay = document.getElementById('botaoPlay');
const video1 = document.getElementById('video1');
const video2 = document.getElementById('video2');
const imagemFinal = document.getElementById('imagemFinal');
const mensagemFinal = document.getElementById('mensagemFinal');
const musica = document.getElementById('musica');
const dedicatedAudio = document.getElementById('dedicatedAudio');

const openLetterBtn = document.getElementById('openLetterBtn');
const closeLetterBtn = document.getElementById('closeLetterBtn');
const letterBackdrop = document.getElementById('letterBackdrop');
const letterBody = document.querySelector('.letter-body');

const openGalleryBtn = document.getElementById('openGalleryBtn');
const closeGalleryBtn = document.getElementById('closeGalleryBtn');
const galleryBackdrop = document.getElementById('galleryBackdrop');
const galleryGrid = document.getElementById('galleryGrid');

const openMusicBtn = document.getElementById('openMusicBtn');
const closeMusicBtn = document.getElementById('closeMusicBtn');
const musicBackdrop = document.getElementById('musicBackdrop');
const musicBody = document.getElementById('musicBody');
const musicPlayButtons = document.querySelectorAll('.music-play-btn');

const zoomBackdrop = document.getElementById('zoomBackdrop');
const zoomImage = document.getElementById('zoomImage');
const closeZoomBtn = document.getElementById('closeZoomBtn');

let currentMusicBtn = null;

video1.addEventListener('ended', () => {
  video1.classList.remove('ativo');
  video2.currentTime = 0;
  video2.classList.add('ativo');
  video2.play();
});

video2.addEventListener('ended', () => {
  video2.classList.remove('ativo');
  imagemFinal.classList.add('ativo');

  setTimeout(() => {
    mensagemFinal.classList.add('visivel');
  }, 900);

  setTimeout(() => {
    openLetterBtn.classList.add('visivel');
    openGalleryBtn.classList.add('visivel');
    openMusicBtn.classList.add('visivel');
  }, 2400);
});

botaoPlay.addEventListener('click', () => {
  musica.play();

  video1.currentTime = 0;
  video1.classList.add('ativo');
  video1.play();

  botaoPlay.classList.add('sumir');
});

/* Carta */
function openLetter() {
  letterBackdrop.hidden = false;
  requestAnimationFrame(() => {
    letterBackdrop.classList.add('is-open');
  });
  if (letterBody) {
    letterBody.scrollTop = 0;
  }
  closeLetterBtn.focus();
}

function closeLetter() {
  letterBackdrop.classList.remove('is-open');
  setTimeout(() => {
    if (!letterBackdrop.classList.contains('is-open')) {
      letterBackdrop.hidden = true;
      openLetterBtn.focus();
    }
  }, 280);
}

openLetterBtn.addEventListener('click', openLetter);
closeLetterBtn.addEventListener('click', closeLetter);

letterBackdrop.addEventListener('click', (event) => {
  if (event.target === letterBackdrop) {
    closeLetter();
  }
});

/* Galeria de Fotos */
function openGallery() {
  galleryBackdrop.hidden = false;
  requestAnimationFrame(() => {
    galleryBackdrop.classList.add('is-open');
  });
  if (galleryGrid) {
    galleryGrid.scrollTop = 0;
  }
  closeGalleryBtn.focus();
}

function closeGallery() {
  galleryBackdrop.classList.remove('is-open');
  setTimeout(() => {
    if (!galleryBackdrop.classList.contains('is-open')) {
      galleryBackdrop.hidden = true;
      openGalleryBtn.focus();
    }
  }, 280);
}

openGalleryBtn.addEventListener('click', openGallery);
closeGalleryBtn.addEventListener('click', closeGallery);

galleryBackdrop.addEventListener('click', (event) => {
  if (event.target === galleryBackdrop) {
    closeGallery();
  }
});

/* Músicas Dedicadas */
function openMusic() {
  musicBackdrop.hidden = false;
  requestAnimationFrame(() => {
    musicBackdrop.classList.add('is-open');
  });
  if (musicBody) {
    musicBody.scrollTop = 0;
  }
  closeMusicBtn.focus();
}

function closeMusic() {
  musicBackdrop.classList.remove('is-open');
  setTimeout(() => {
    if (!musicBackdrop.classList.contains('is-open')) {
      musicBackdrop.hidden = true;
      openMusicBtn.focus();
    }
  }, 280);
}

openMusicBtn.addEventListener('click', openMusic);
closeMusicBtn.addEventListener('click', closeMusic);

musicBackdrop.addEventListener('click', (event) => {
  if (event.target === musicBackdrop) {
    closeMusic();
  }
});

function clearPlayingState() {
  musicPlayButtons.forEach((btn) => {
    btn.classList.remove('tocando');
    const item = btn.closest('.music-item');
    if (item) item.classList.remove('tocando');
  });
}

musicPlayButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const src = btn.dataset.src;

    // Se clicar na música que já está tocando, pausa
    if (currentMusicBtn === btn && !dedicatedAudio.paused) {
      dedicatedAudio.pause();
      clearPlayingState();
      return;
    }

    // Para a música de fundo (TV Girl) antes de tocar a escolhida
    if (!musica.paused) {
      musica.pause();
    }

    // Se for outra música, troca o arquivo e volta pro início
    if (currentMusicBtn !== btn) {
      dedicatedAudio.src = src;
      dedicatedAudio.currentTime = 0;
      currentMusicBtn = btn;
    }

    clearPlayingState();
    btn.classList.add('tocando');
    const item = btn.closest('.music-item');
    if (item) item.classList.add('tocando');

    dedicatedAudio.play();
  });
});

dedicatedAudio.addEventListener('ended', () => {
  clearPlayingState();
  currentMusicBtn = null;
});

/* Zoom nas Fotos */
function openZoom(src, alt) {
  zoomImage.src = src;
  zoomImage.alt = alt || 'Foto ampliada';
  zoomBackdrop.hidden = false;
  requestAnimationFrame(() => {
    zoomBackdrop.classList.add('is-open');
  });
  closeZoomBtn.focus();
}

function closeZoom() {
  zoomBackdrop.classList.remove('is-open');
  setTimeout(() => {
    if (!zoomBackdrop.classList.contains('is-open')) {
      zoomBackdrop.hidden = true;
      zoomImage.src = '';
    }
  }, 250);
}

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (img) {
      openZoom(img.src, img.alt);
    }
  });
});

closeZoomBtn.addEventListener('click', closeZoom);

zoomBackdrop.addEventListener('click', (event) => {
  if (event.target === zoomBackdrop) {
    closeZoom();
  }
});

/* Fechar com a tecla ESC (respeitando a ordem de cima para baixo) */
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;

  if (!zoomBackdrop.hidden) {
    closeZoom();
  } else if (!galleryBackdrop.hidden) {
    closeGallery();
  } else if (!musicBackdrop.hidden) {
    closeMusic();
  } else if (!letterBackdrop.hidden) {
    closeLetter();
  }
});