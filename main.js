async function carregarPersonagens() {
  const container = document.getElementById("container-personagens");
  if (!container) return;

// Substitua a linha do áudio por esta no seu main.js
const somRasgar = new Audio("https://https://www.epidemicsound.com/pt/sound-effects/tracks/2eb0f28d-7ab5-4597-8133-306fd9ec43dd/.org");
somRasgar.volume = 0.6; // Ajusta o volume para 60%


  try {
    const resposta = await fetch("personagens.json");
    const personagens = await resposta.json();
    container.innerHTML = "";
    let cardAberto = null;

    personagens.forEach(personagem => {
      const card = document.createElement("div");
      card.className = "card-pirata";
      
      card.innerHTML = `
        <div class="card-inner">
          <div class="card-front">
            <img src="${personagem.imagem}" alt="${personagem.nome}">
            <div class="card-info">
              <h3 class="nome">${personagem.nome}</h3>
              <p>${personagem.alcunha}</p>
              <div class="recompensa">${personagem.recompensa}</div>
            </div>
          </div>
          <div class="card-back">
            <h3>${personagem.nome}</h3>
            <p>${personagem.descricao}</p>
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        somRasgar.currentTime = 0;
        somRasgar.play().catch(e => console.log("Áudio aguardando clique:", e));

        if (cardAberto && cardAberto !== card) {
          cardAberto.classList.remove("virado");
        }
        card.classList.add("virado");
        cardAberto = card;
      });

      card.addEventListener("mouseleave", () => {
        card.classList.remove("virado");
        if (cardAberto === card) {
          cardAberto = null;
        }
      });

      container.appendChild(card);
    });
  } catch (erro) {
    container.innerHTML = "<p>Erro ao carregar personagens.</p>";
    console.error(erro);
  }
}

// Executa a função imediatamente ao iniciar a página
carregarPersonagens();
