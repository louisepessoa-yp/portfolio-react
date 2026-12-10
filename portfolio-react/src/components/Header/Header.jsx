import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import ThemeToggle from '../ThemeToggle/ThemeToggle'

const links = [
  { to: '/', rotulo: 'Home', end: true },
  { to: '/sobre', rotulo: 'Sobre', end: false },
  { to: '/projetos', rotulo: 'Projetos', end: false },
  { to: '/contato', rotulo: 'Contato', end: false },
]

function classeDoLink({ isActive }) {
  const base = 'block rounded-md px-3 py-2 text-sm font-medium transition-colors'
  return isActive
    ? `${base} bg-indigo-800 text-white`
    : `${base} text-indigo-100 hover:bg-indigo-500 hover:text-white dark:hover:bg-indigo-700`
}

function Header() {
  const [aberto, setAberto] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-indigo-600 shadow-md dark:bg-indigo-900">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <NavLink to="/" className="text-xl font-bold text-white">
          Sarah Pessoa
        </NavLink>

        <div className="flex items-center gap-1">
          <ul
            className={`${
              aberto ? 'flex' : 'hidden'
            } absolute left-0 top-16 w-full flex-col gap-1 bg-indigo-600 p-3 dark:bg-indigo-900 md:static md:flex md:w-auto md:flex-row md:gap-2 md:bg-transparent md:p-0 md:dark:bg-transparent`}
          >
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={classeDoLink}
                  onClick={() => setAberto(false)}
                >
                  {link.rotulo}
                </NavLink>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <button
            type="button"
            aria-label="Abrir ou fechar menu"
            aria-expanded={aberto}
            onClick={() => setAberto(!aberto)}
            className="rounded-md p-2 text-white hover:bg-indigo-500 dark:hover:bg-indigo-700 md:hidden"
          >
            {aberto ? '✕' : '☰'}
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Header
