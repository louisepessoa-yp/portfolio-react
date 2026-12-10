import { createContext, useEffect, useState } from 'react'

export const ThemeContext = createContext(null)

const CHAVE_STORAGE = 'tema'

function lerTemaInicial() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE)
    if (salvo === 'light' || salvo === 'dark') return salvo
  } catch {
    // localStorage indisponível: segue para a preferência do sistema
  }

  const prefereEscuro = window.matchMedia?.('(prefers-color-scheme: dark)').matches
  return prefereEscuro ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(lerTemaInicial)

  // Sincroniza o tema com o <html> e salva a preferência
  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'dark')

    try {
      localStorage.setItem(CHAVE_STORAGE, tema)
    } catch {
      // ignora falhas ao salvar
    }
  }, [tema])

  function alternarTema() {
    setTema((atual) => (atual === 'dark' ? 'light' : 'dark'))
  }

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>{children}</ThemeContext.Provider>
  )
}
