const estados = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA",
                 "MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN",
                 "RS","RO","RR","SC","SP","SE","TO"];

const cidadesPorEstado = {
  SP: ["Sao Paulo","Campinas","Santos"],
  RJ: ["Rio de Janeiro","Niterói","Petrópolis"],
  MG: ["Belo Horizonte","Uberlândia","Ouro Preto"],
  // Continue preenchendo com outras cidades ou busque via API
};

const botao = document.getElementById('botaoPesquisar');
const popup = document.getElementById('popupEstados');
const popupConteudo = document.getElementById('popupConteudo');
const weekCards = document.querySelectorAll('.week .card'); // Corrigido

botao.addEventListener('click', () => {
  popup.style.display = 'flex';
  popupConteudo.innerHTML = '<h3>Escolha um Estado</h3>';

  estados.forEach(uf => {
    const div = document.createElement('div');
    div.textContent = uf;
    div.className = 'estado';

    div.addEventListener('click', () => {
      mostrarCidades(uf);
    });

    popupConteudo.appendChild(div);
  });
});

// Função que mostra cidades de um estado
function mostrarCidades(uf) {
  popupConteudo.innerHTML = `<h3>Escolha uma cidade em ${uf}</h3>`;
  const cidades = cidadesPorEstado[uf] || [];

  if (cidades.length === 0) {
    popupConteudo.innerHTML += "<p>Nenhuma cidade cadastrada.</p>";
    return;
  }

  cidades.forEach(cidade => {
    const div = document.createElement('div');
    div.textContent = cidade;
    div.className = 'estado';

    div.addEventListener('click', async () => {
      popup.style.display = 'none';

      // Normaliza a cidade para remover espaços e acentos
      const cidadeFormatada = cidade
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, "")
        .toLowerCase();

      try {
        const res = await fetch(`http://localhost:3000/clima/${cidadeFormatada}`);
        const data = await res.json();

        if (data.erro) {
          alert(data.erro);
        } else {
          // Atualiza o primeiro card com os dados do clima
          const card = weekCards[0];
          card.querySelector('.cidade').textContent = data.cidade;
          card.querySelector('.temperatura').textContent = data.temperatura;
          card.querySelector('.clima').textContent = data.clima;
          card.querySelector('.vento').textContent = data.vento;
        }
      } catch (err) {
        alert("Erro ao buscar clima: " + err.message);
      }
    });

    popupConteudo.appendChild(div);
  });
}

// Fechar popup ao clicar fora
popup.addEventListener('click', (e) => {
  if (e.target === popup) popup.style.display = 'none';
});
