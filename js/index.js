function adicionar() {
  const input1 = document.getElementById("listaFilmes");
  const input2 = document.getElementById("listaGenero");
  const input3 = document.getElementById("listaDiretor");
  const tabela = document.getElementById("tabela-items");

  if (
    input1.value.trim() === "" ||
    input2.value.trim() === "" ||
    input3.value.trim() === ""
  ) {
    alert("Por gentileza, preencha todos os campos para que possua o máximo possível da experiência! Agradecemos a compreensão 😁");
    return;
  }

  const tr = document.createElement("tr");

  // --- 1. Células de Texto (Nome, Gênero, Diretor) ---
  const tdNome = document.createElement("td");
  tdNome.innerText = input1.value;
  
  const tdGenero = document.createElement("td");
  tdGenero.innerText = input2.value;
  
  const tdDiretor = document.createElement("td");
  tdDiretor.innerText = input3.value;

  // --- 2. Célula de Status (Gaveta/Select) ---
  const tdStatus = document.createElement("td");
  const select = document.createElement("select");
  
  const optPendente = new Option("PENDENTE ⏳", "pendente");
  optPendente.className = "Gaveta-Status";

  const optVisto = new Option("VISTO ✅", "visto");
  optVisto.className = "Visto-Estrela";

  select.add(optPendente);
  select.add(optVisto);
  
  // Lógica para riscar o nome do filme quando mudar para "Visto"
  select.onchange = function () {

    if (select.value === "visto") {
      tdNome.style.textDecoration = "line-through";
      tdNome.style.opacity = "1";
    } else {
      tdNome.style.textDecoration = "none";
      tdNome.style.opacity = "1";
    }
  };
  tdStatus.appendChild(select);

  // --- 3. Célula de Nota (5 Estrelas) ---
  const tdNota = document.createElement("td");
  const estrelaContainer = document.createElement("div");
  estrelaContainer.className = "estrela-container";

  // Criar 5 estrelas vazias
  for (let i = 1; i <= 5; i++) {
    const estrela = document.createElement("span");
    estrela.innerHTML = "&#9734;"; // Estrela vazia (☆)
    
    estrela.onclick = function() {
      const todasEstrelas = estrelaContainer.querySelectorAll("span");
      todasEstrelas.forEach((s, index) => {
        if (index < i) {
          s.innerHTML = "&#9733;"; // Preenchida (★)
          s.classList.add("preenchida");
        } else {
          s.innerHTML = "&#9734;"; // Vazia (☆)
          s.classList.remove("preenchida");
        }
      });
    };
    estrelaContainer.appendChild(estrela);
  }
  tdNota.appendChild(estrelaContainer);

  const tdAcao = document.createElement("td");
  const btn = document.createElement("button");
  btn.innerText = "X";
  btn.className = "btn-remover";
  btn.onclick = function () {
    tr.remove();
  };
  tdAcao.appendChild(btn);


  tr.appendChild(tdNome);
  tr.appendChild(tdGenero);
  tr.appendChild(tdDiretor);
  tr.appendChild(tdStatus);
  tr.appendChild(tdNota);
  tr.appendChild(tdAcao);

  tabela.appendChild(tr);

  input1.value = "";
  input2.value = "";
  input3.value = "";
  input1.focus();
}