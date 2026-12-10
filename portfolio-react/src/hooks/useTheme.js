import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext'

// Atalho para consumir o ThemeContext com segurança
function useTheme() {
  const contexto = useContext(ThemeContext)

  if (!contexto) {
    throw new Error('useTheme deve ser usado dentro de um <ThemeProvider>')
  }

  return contexto
}

export default useTheme
