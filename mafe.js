const botaoPlay = document.getElementById('botaoPlay');
const video1 = document.getElementById('video1');
const video2 = document.getElementById('video2');
const imagemFinal = document.getElementById('imagemFinal');
const mensagemFinal = document.getElementById('mensagemFinal');
const shelfContainer = document.getElementById('shelfContainer');
const musica = document.getElementById('musica');
const dedicatedAudio = document.getElementById('dedicatedAudio');

const openLetterBtn = document.getElementById('openLetterBtn');
const closeLetterBtn = document.getElementById('closeLetterBtn');
const letterBackdrop = document.getElementById('letterBackdrop');
const letterBody = document.querySelector('#letterBackdrop .letter-body');

const openPoemsBtn = document.getElementById('openPoemsBtn');
const closePoemsBtn = document.getElementById('closePoemsBtn');
const poemsBackdrop = document.getElementById('poemsBackdrop');
const poemsModalTitle = document.getElementById('poemsModalTitle');
const backToPoemsBtn = document.getElementById('backToPoemsBtn');
const poemsGrid = document.getElementById('poemsGrid');
const poemReader = document.getElementById('poemReader');

const openGalleryBtn = document.getElementById('openGalleryBtn');
const closeGalleryBtn = document.getElementById('closeGalleryBtn');
const galleryBackdrop = document.getElementById('galleryBackdrop');
const galleryGrid = document.getElementById('galleryGrid');

const openClockBtn = document.getElementById('openClockBtn');
const closeClockBtn = document.getElementById('closeClockBtn');
const clockBackdrop = document.getElementById('clockBackdrop');
const contadorDias = document.getElementById('contadorDias');
const contadorHoras = document.getElementById('contadorHoras');

const openMusicBtn = document.getElementById('openMusicBtn');
const closeMusicBtn = document.getElementById('closeMusicBtn');
const musicBackdrop = document.getElementById('musicBackdrop');
const musicBody = document.getElementById('musicBody');
const musicPlayButtons = document.querySelectorAll('.music-play-btn');

const zoomBackdrop = document.getElementById('zoomBackdrop');
const zoomImage = document.getElementById('zoomImage');
const closeZoomBtn = document.getElementById('closeZoomBtn');

let currentMusicBtn = null;

/* Marco inicial: 28/12/2025 às 00:00:00 (mês em JS começa do 0, então dezembro = 11) */
const dataInicio = new Date(2025, 11, 28, 0, 0, 0);

function atualizarContador() {
  const agora = new Date();
  const diferenca = agora - dataInicio;

  if (diferenca < 0) {
    contadorDias.textContent = '0 dias';
    contadorHoras.textContent = '00h 00m 00s';
    return;
  }

  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
  const segundos = Math.floor((diferenca / 1000) % 60);

  const hh = String(horas).padStart(2, '0');
  const mm = String(minutos).padStart(2, '0');
  const ss = String(segundos).padStart(2, '0');

  contadorDias.textContent = `${dias} ${dias === 1 ? 'dia' : 'dias'}`;
  contadorHoras.textContent = `${hh}h ${mm}m ${ss}s`;
}

atualizarContador();
setInterval(atualizarContador, 1000);

/* Lista de poemas (para adicionar mais no futuro, basta incluir outro objeto aqui) */
const poemsData = [
  {
    title: 'Coração Conturbado',
    content: `O fundo do meu coração é conturbado.
Pois uma pessoa consegue deixar ele barulhento e silencioso ao mesmo tempo.
A pessoa que faz isso é você, meu amor.

Barulhento porque ele palpita intensamente todos os dias pensando em você.
Silencioso porque a sua presença também o acalma e o aconchega.
Barulhento quando conversamos sobre o nosso futuro e as milhões de coisas que vamos realizar juntos.
Silencioso quando conversamos sobre qualquer coisa e o mundo lá fora parece não existir.

Mas de qualquer forma, tudo que sinto aqui dentro por você é muito lindo.
Uma mistura de singeleza, romance e muito carinho.
E a sensação de te amar é inexplicável.

Cada pontinho brilhante no céu representa um motivo a mais pra eu amar você.
Cada mensagem nossa eu guardo na memória e no peito.
Cada segundo que se passa eu sinto que vale a pena viver.
E por você, cada dia eu só me apaixono mais e mais pela sua pessoa.

Eu te amo, meu amor. 💗`
  },
  {
    title: 'Amor Sem Escala',
    content: `Às vezes me questiono se consigo demonstrar o tamanho do meu amor por você de alguma forma...
Um tamanho concreto, objetivo e mensurável.
E refletindo bem, muito bem...
Constato que é impossível.

Eu amo você mais do que o Van Gogh amou a arte.
Eu amo você mais do que o Beethoven amou a música.
Eu amo você mais do que a Frida Kahlo amou a pintura.
Eu amo você mais do que o Machado de Assis amou a escrita.

Mas nem o tamanho do universo consegue explicar o quanto te amo.
Mas nem a velocidade da luz seria rápida o bastante pra acompanhar o quanto meu coração te procura.
Mas nem a distância entre as galáxias mais distantes consegue representar o alcance do meu amor por você.
Mas nem todo o tempo desde o início do mundo daria pra explicar o tamanho do que eu sinto por você.

Nenhuma palavra, nenhuma demonstração consegue explicar o quanto eu amo você.
Mas no final das contas...
A única palavra que descreve meus sentimentos por ti...
É que meu amor por você é INEFÁVEL.`
  }
];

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
    shelfContainer.classList.add('visivel');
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

/* Poemas */
function renderPoemsGrid() {
  poemsGrid.innerHTML = '';
  poemsData.forEach((poem) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'poem-subcard';
    btn.textContent = poem.title;
    btn.addEventListener('click', () => showPoemContent(poem));
    poemsGrid.appendChild(btn);
  });
}

function showPoemsList() {
  poemsModalTitle.textContent = 'Poemas para você';
  backToPoemsBtn.hidden = true;
  poemReader.hidden = true;
  poemsGrid.hidden = false;
  poemsGrid.scrollTop = 0;
}

function showPoemContent(poem) {
  poemsModalTitle.textContent = poem.title;
  poemReader.textContent = poem.content;
  poemsGrid.hidden = true;
  poemReader.hidden = false;
  backToPoemsBtn.hidden = false;
  poemReader.scrollTop = 0;
}

function openPoems() {
  showPoemsList();
  poemsBackdrop.hidden = false;
  requestAnimationFrame(() => {
    poemsBackdrop.classList.add('is-open');
  });
  closePoemsBtn.focus();
}

function closePoems() {
  poemsBackdrop.classList.remove('is-open');
  setTimeout(() => {
    if (!poemsBackdrop.classList.contains('is-open')) {
      poemsBackdrop.hidden = true;
      showPoemsList();
      openPoemsBtn.focus();
    }
  }, 280);
}

renderPoemsGrid();

openPoemsBtn.addEventListener('click', openPoems);
closePoemsBtn.addEventListener('click', closePoems);
backToPoemsBtn.addEventListener('click', showPoemsList);

poemsBackdrop.addEventListener('click', (event) => {
  if (event.target === poemsBackdrop) {
    closePoems();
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

/* Relógio / Contador */
function openClock() {
  atualizarContador();
  clockBackdrop.hidden = false;
  requestAnimationFrame(() => {
    clockBackdrop.classList.add('is-open');
  });
  closeClockBtn.focus();
}

function closeClock() {
  clockBackdrop.classList.remove('is-open');
  setTimeout(() => {
    if (!clockBackdrop.classList.contains('is-open')) {
      clockBackdrop.hidden = true;
      openClockBtn.focus();
    }
  }, 280);
}

openClockBtn.addEventListener('click', openClock);
closeClockBtn.addEventListener('click', closeClock);

clockBackdrop.addEventListener('click', (event) => {
  if (event.target === clockBackdrop) {
    closeClock();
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

    if (currentMusicBtn === btn && !dedicatedAudio.paused) {
      dedicatedAudio.pause();
      clearPlayingState();
      return;
    }

    if (!musica.paused) {
      musica.pause();
    }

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
  } else if (!poemsBackdrop.hidden) {
    if (!poemReader.hidden) {
      showPoemsList();
    } else {
      closePoems();
    }
  } else if (!galleryBackdrop.hidden) {
    closeGallery();
  } else if (!clockBackdrop.hidden) {
    closeClock();
  } else if (!musicBackdrop.hidden) {
    closeMusic();
  } else if (!letterBackdrop.hidden) {
    closeLetter();
  }
});