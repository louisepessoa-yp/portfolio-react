import { perfil } from '../../data/perfil'

function Footer() {
  return (
    <footer className="bg-gray-800 p-4 text-center text-sm text-gray-200 dark:bg-black">
      <p>
        © {new Date().getFullYear()} {perfil.nome}. Feito com React, Tailwind CSS e React Router.
      </p>
    </footer>
  )
}

export default Footer
