import Card from '../../components/Card/Card'
import { perfil } from '../../data/perfil'

function Contato() {
  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold text-indigo-600 dark:text-indigo-300">Contato</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {perfil.contatos.map((contato) => (
          <Card key={contato.rotulo} titulo={contato.rotulo}>
            <a
              href={contato.href}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all text-sm text-gray-600 hover:text-indigo-600 hover:underline dark:text-gray-300 dark:hover:text-indigo-300"
            >
              {contato.valor}
            </a>
          </Card>
        ))}

        <Card titulo="Localização">
          <p className="text-sm text-gray-600 dark:text-gray-300">{perfil.localizacao}</p>
        </Card>
      </div>
    </section>
  )
}

export default Contato
