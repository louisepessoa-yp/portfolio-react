import { Link } from 'react-router-dom'
import Button from '../../components/Button/Button'
import Badge from '../../components/Badge/Badge'
import { perfil } from '../../data/perfil'

function Home() {
  return (
    <section className="py-10 text-center">
      <div className="mb-4">
        <Badge variant="success">{perfil.status}</Badge>
      </div>

      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
        Olá, eu sou
      </p>
      <h1 className="mb-2 text-4xl font-bold sm:text-5xl">{perfil.nome}</h1>
      <h2 className="mb-1 text-xl text-gray-600 dark:text-gray-300">{perfil.cargo}</h2>
      <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
        {perfil.periodo} · {perfil.formacao}
      </p>

      <p className="mx-auto mb-8 max-w-xl text-gray-600 dark:text-gray-300">{perfil.resumo}</p>

      <div className="flex flex-wrap justify-center gap-3">
        <Button as={Link} to="/projetos" size="lg">
          Ver projetos
        </Button>
        <Button as={Link} to="/contato" variant="secondary" size="lg">
          Entrar em contato
        </Button>
      </div>
    </section>
  )
}

export default Home
