const cards = document.querySelectorAll(".card");
const totalEl = document.querySelector("#total");
const enviar = document.querySelector("#enviar");
const numero = "5500000000000";
const passo = 0.5;

function formatarReal(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function atualizarPedido() {
  let total = 0;
  const linhas = [];

  cards.forEach(function (card) {
    const quantidade = Number(card.dataset.quantidade);
    const preco = Number(card.dataset.preco);

    if (quantidade > 0) {
      total = total + quantidade * preco;
      linhas.push("- " + card.dataset.nome + ": " + quantidade.toLocaleString("pt-BR") + " kg");
    }
  });

  totalEl.textContent = formatarReal(total);

  let mensagem = "Olá! Gostaria de fazer um pedido.";
  if (linhas.length > 0) {
    mensagem = "Olá! Quero fazer um pedido:\n" + linhas.join("\n") + "\nTotal: " + formatarReal(total);
  }

  enviar.href = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem);
}

cards.forEach(function (card) {
  const qtd = card.querySelector(".qtd");
  const mais = card.querySelector(".mais");
  const menos = card.querySelector(".menos");
  const subtotal = card.querySelector(".subtotal");
  const preco = Number(card.dataset.preco);
  let quantidade = 0;

  card.querySelector(".preco").textContent = formatarReal(preco) + " por kg";
  card.dataset.quantidade = 0;

  function atualizar() {
    qtd.textContent = quantidade.toLocaleString("pt-BR");
    subtotal.textContent = "Subtotal: " + formatarReal(quantidade * preco);
    card.dataset.quantidade = quantidade;
    atualizarPedido();
  }

  mais.addEventListener("click", function () {
    quantidade = quantidade + passo;
    atualizar();
  });

  menos.addEventListener("click", function () {
    if (quantidade > 0) {
      quantidade = quantidade - passo;
      atualizar();
    }
  });
});

atualizarPedido();