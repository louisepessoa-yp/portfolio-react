const BASE_URL = 'https://api.github.com'

// Erro que carrega o status HTTP, para a tela decidir a mensagem certa
export class ApiError extends Error {
  constructor(mensagem, status) {
    super(mensagem)
    this.name = 'ApiError'
    this.status = status
  }
}

// Função base de fetch, reutilizada por todos os serviços.
export async function get(caminho, { signal } = {}) {
  // Falhas de rede rejeitam a Promise (TypeError)
  const resposta = await fetch(`${BASE_URL}${caminho}`, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  })

  // Erros HTTP (404, 403, 500...) não rejeitam sozinhos: checamos resposta.ok
  if (!resposta.ok) {
    throw new ApiError(`Erro HTTP ${resposta.status}`, resposta.status)
  }

  return resposta.json()
}
