console.log("JavaScript carregado");


//------------------ MODAL DE CONTATO ----------------------------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('modal');
    const openModalButton = document.getElementById('openModal');
    const closeModalButton = document.getElementById('closeContactModal');

    // Garante que o modal esteja escondido ao carregar a página
    modal.style.display = 'none';

    openModalButton.addEventListener('click', function () {
        modal.style.display = 'flex'; // Exibe o modal como flex para centralizar
    });

    closeModalButton.addEventListener('click', function () {
        modal.style.display = 'none'; // Oculta o modal
    });

    // Fecha o modal ao clicar fora do conteúdo do modal
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

//------------------ MODAL DE ENDEREÇO ----------------------------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    const mapModal = document.getElementById('mapModal');
    const openModalButton = document.getElementById('openMapModal');
    const closeModalButton = document.getElementById('closeMapModal');

    // Garante que o modal esteja escondido ao carregar a página
    mapModal.style.display = 'none';

    openModalButton.addEventListener('click', function () {
        mapModal.style.display = 'flex'; // Exibe o modal como flex para centralizar
    });

    closeModalButton.addEventListener('click', function () {
        mapModal.style.display = 'none'; // Oculta o modal
    });

    // Fecha o modal ao clicar fora do conteúdo do modal
    window.addEventListener('click', (event) => {
        if (event.target === mapModal) {
            mapModal.style.display = 'none';
        }
    });
});



const video = document.getElementById("bgVideo");
const fade = document.getElementById("videoFade");

// Define a velocidade (1 = normal, 0.7 = mais lento, 1.5 = mais rápido)
//Velocidade  Valor
//Lento   0.5 – 0.9
//Normal  1.0
//Rápido  1.25 – 2.0 
video.playbackRate = 0.7;

// Quando o vídeo começa
video.addEventListener("play", () => {
  fade.style.opacity = 0; // Fade-in
});

// Antes de reiniciar, escurece
setInterval(() => {
 if (video.duration - video.currentTime <= 2) { // Últimos 2s
      fade.style.opacity = 1; // Fade-out
 }
}, 500);

// Quando o vídeo termina naturalmente
video.addEventListener("ended", () => {
  // Reinicia o vídeo manualmente
  video.currentTime = 0;
  video.play();

  // Aplica a velocidade novamente após reiniciar
  video.playbackRate = 0.7;

  // Espera um pouquinho e aplica fade-in novamente
  setTimeout(() => {
    fade.style.opacity = 0;
  }, 100); // pequeno delay para garantir efeito
});

