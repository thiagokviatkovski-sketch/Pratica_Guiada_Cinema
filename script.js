// 1. Elementos da página usados pela consulta.
const formCinema = document.querySelector("#form-cinema")
const campoSessao = document.querySelector("#sessao")
// Use no desafio para desativar e reativar o botão.
const botaoConsultar = formCinema.querySelector('button[type="submit"]')
const mensagemCinema = document.querySelector("#mensagem-cinema")
const resultadoCinema = document.querySelector("#resultado-cinema")
const filme = document.querySelector("#filme")
const horario = document.querySelector("#horario")
const lugares = document.querySelector("#lugares")

// 2. A API já está pronta em api-treino.js. Complete esta função seguindo
// as etapas do enunciado no index.html.
async function buscarSessao(evento) {
  evento.preventDefault()
  resultadoCinema.hidden = true
  mensagemCinema.textContent = "Consultando sessão..."
  botaoConsultar.disabled = true

  // Etapa 1: mostre aqui uma mensagem enquanto a consulta está em andamento.

  try {
    const resposta = await consultarSessao(campoSessao.value)

    if(!resposta.ok) {
      if (resposta.status === 404) {
        mensagemCinema.textContent = "Sessão não encontrada."
      } else if (resposta.status === 500) {
        mensagemCinema.textContent = "Erro no servidor, tente novamente mais tarde."
      } else {
        mensagemCinema.textContent = "Erro não identificado, tente novamente mais tarde."
      }
      return
    }

    // Etapa 2: verifique resposta.ok antes de ler o JSON.
    // Se a resposta for 404, mostre uma mensagem e use return.

    const sessao = await resposta.json()
    filme.textContent = sessao.filme ?? "Filme sem título"
    horario.textContent = sessao.horario ?? ""
    lugares.textContent = sessao.lugares ?? ""
    resultadoCinema.hidden = false
    mensagemCinema.textContent = "Sessão encontrada com sucesso!"

    // Etapa 3: mostre uma mensagem de sucesso.
  } catch (erro) {
    // Etapa 4: oriente a pessoa a tentar novamente.
    mensagemCinema.textContent = "Erro de conexão, tente novamente mais tarde"
    console.error(erro)
  } finally {
    botaoConsultar.disabled = false
  }

  // Desafio: desative o botão durante a consulta e reative-o com finally.
}

formCinema.addEventListener("submit", buscarSessao)
