// API simulada da demonstração. Funciona sem internet.
async function consultarSessao(opcao) {
  await new Promise(resolve => setTimeout(resolve, 800))

  if (opcao === "offline") {
    throw new TypeError("Falha de conexão simulada")
  }

  const status = Number(opcao)
  const sessao = { filme: "Depois do Último Trem", horario: "19h30", lugares: 12 }
  const dados = status === 200 ? sessao : {}

  return new Response(JSON.stringify(dados), { status })
}
