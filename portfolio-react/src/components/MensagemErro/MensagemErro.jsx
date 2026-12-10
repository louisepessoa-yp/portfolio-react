import Button from '../Button/Button'

function MensagemErro({ mensagem, onTentarNovamente }) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-300 bg-red-100 p-6 text-center text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
    >
      <h2 className="mb-2 text-lg font-semibold">Ops, algo deu errado</h2>
      <p className="mb-4 text-sm">{mensagem}</p>
      <Button variant="danger" onClick={onTentarNovamente}>
        Tentar novamente
      </Button>
    </div>
  )
}

export default MensagemErro
