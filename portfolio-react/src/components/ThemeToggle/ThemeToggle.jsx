import useTheme from '../../hooks/useTheme'

function ThemeToggle() {
  const { tema, alternarTema } = useTheme()
  const escuro = tema === 'dark'

  return (
    <button
      type="button"
      onClick={alternarTema}
      aria-label={escuro ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
      title={escuro ? 'Tema claro' : 'Tema escuro'}
      className="rounded-md p-2 text-lg text-white transition-colors hover:bg-indigo-500 dark:hover:bg-indigo-700"
    >
      {escuro ? '☀️' : '🌙'}
    </button>
  )
}

export default ThemeToggle
