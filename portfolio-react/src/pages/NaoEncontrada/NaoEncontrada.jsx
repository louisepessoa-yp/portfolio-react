import { Link } from 'react-router-dom'
import Button from '../../components/Button/Button'

function NaoEncontrada() {
  return (
    <section className="py-10 text-center">
      <h1 className="mb-2 text-4xl font-bold text-red-600">404</h1>
      <p className="mb-6 text-gray-600 dark:text-gray-300">Página não encontrada.</p>
      <Button as={Link} to="/">
        Ir para a Home
      </Button>
    </section>
  )
}

export default NaoEncontrada
