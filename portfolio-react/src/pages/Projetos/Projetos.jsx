import Card from '../../components/Card/Card'
import Badge from '../../components/Badge/Badge'
import Button from '../../components/Button/Button'
import Spinner from '../../components/Spinner/Spinner'
import MensagemErro from '../../components/MensagemErro/MensagemErro'
import useFetch from '../../hooks/useFetch'
import { listarRepositorios } from '../../services/githubService'
import { ApiError } from '../../services/api'
import { GITHUB_USER } from '../../config/config'
import { perfil } from '../../data/perfil'

function mensagemDeErro(erro) {
  if (erro instanceof ApiError) {
    if (erro.status === 404) return `Usuário "${GITHUB_USER}" não encontrado no GitHub.`
    if (erro.status === 403) {
      return 'Limite de requisições da API do GitHub atingido. Tente novamente mais tarde.'
    }
    return `A API respondeu com erro (${erro.status}).`
  }
  return 'Não foi possível conectar. Verifique sua internet e tente novamente.'
}

function Projetos() {
  // Rota de API: repositórios públicos do GitHub
  const { dados, carregando, erro, recarregar } = useFetch(
    (signal) => listarRepositorios(GITHUB_USER, { signal }),
    [GITHUB_USER]
  )

  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold text-indigo-600 dark:text-indigo-300">Projetos</h1>

      <h2 className="mb-4 text-xl font-semibold">Em destaque</h2>
      <div className="mb-10 grid gap-4 md:grid-cols-3">
        {perfil.projetosDestaque.map((projeto) => (
          <Card key={projeto.nome} titulo={projeto.nome}>
            <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">{projeto.descricao}</p>

            <div className="mb-4 flex flex-1 flex-wrap content-start gap-1">
              {projeto.tecnologias.map((tec) => (
                <Badge key={tec} variant="info">
                  {tec}
                </Badge>
              ))}
            </div>

            <Button
              as="a"
              href={projeto.link}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
            >
              Ver detalhes →
            </Button>
          </Card>
        ))}
      </div>

      <h2 className="mb-1 text-xl font-semibold">No GitHub</h2>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
        Repositórios públicos mais recentes de <strong>{GITHUB_USER}</strong>, vindos da API do GitHub.
      </p>

      {carregando && <Spinner />}

      {erro && <MensagemErro mensagem={mensagemDeErro(erro)} onTentarNovamente={recarregar} />}

      {dados && dados.length === 0 && (
        <p className="py-8 text-center text-gray-500 dark:text-gray-400">
          Nenhum repositório público encontrado.
        </p>
      )}

      {dados && dados.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dados.map((repo) => (
            <Card
              key={repo.id}
              titulo={repo.name}
              destaque={repo.language && <Badge variant="info">{repo.language}</Badge>}
            >
              <p className="mb-4 flex-1 text-sm text-gray-600 dark:text-gray-300">
                {repo.description || 'Sem descrição.'}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  ⭐ {repo.stargazers_count}
                </span>
                <Button
                  as="a"
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="sm"
                >
                  Ver no GitHub
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}

export default Projetos
