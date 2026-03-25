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
}
