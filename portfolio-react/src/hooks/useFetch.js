import { useEffect, useState } from 'react'

// Hook reutilizável para buscar dados: controla loading, erro e dados,
// e cancela a requisição quando o componente sai da tela.
// fetcher: função que recebe o signal e devolve uma Promise.
function useFetch(fetcher, deps = []) {
  const [estado, setEstado] = useState({ dados: null, carregando: true, erro: null })
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    const controlador = new AbortController()
    setEstado({ dados: null, carregando: true, erro: null })

    fetcher(controlador.signal)
      .then((dados) => setEstado({ dados, carregando: false, erro: null }))
      .catch((erro) => {
        if (erro.name === 'AbortError') return
        setEstado({ dados: null, carregando: false, erro })
      })

    return () => controlador.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tentativa])

  return { ...estado, recarregar: () => setTentativa((t) => t + 1) }
}

export default useFetch
