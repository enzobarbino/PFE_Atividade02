function adicionar() {
  const input1 = document.getElementById("listaFilmes");
  const input2 = document.getElementById("listaGenero");
  const input3 = document.getElementById("listaStreaming");
  const input4 = document.getElementById("listaStatus");
  const tabela = document.getElementById("tabela");

  if (
    input1.value.trim() === "" ||
    input2.value.trim() === "" ||
    input3.value.trim() === "" ||
    input4.value.trim() === ""
  ) {
    alert("Digite um valor válido!!!");
    return;
  }

  const tr = document.createElement("tr");

  function criarCelula(valor) {
    const td = document.createElement("td");
    td.innerText = valor;
    return td;
  }

  const tdAcao = document.createElement("td");

  const btn = document.createElement("button");
  btn.innerText = "Remover";
  btn.className = "btn-remover";

  btn.onclick = function () {
    tr.remove();
  }

  tdAcao.appendChild(btn);

  tr.appendChild(criarCelula(input1.value));
  tr.appendChild(criarCelula(input2.value));
  tr.appendChild(criarCelula(input3.value));
  tr.appendChild(criarCelula(input4.value));
  tr.appendChild(tdAcao);

  tabela.appendChild(tr);

  input1.value = "";
  input2.value = "";
  input3.value = "";
  input4.value = "";

  input1.focus();
}