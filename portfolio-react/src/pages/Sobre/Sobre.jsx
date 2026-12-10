import Card from '../../components/Card/Card'
import Badge from '../../components/Badge/Badge'
import { perfil } from '../../data/perfil'

function Sobre() {
  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold text-indigo-600 dark:text-indigo-300">Sobre mim</h1>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <Card titulo="Construindo minha trajetória em tecnologia">
            <div className="space-y-3 text-gray-600 dark:text-gray-300">
              {perfil.sobre.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
          </Card>
        </div>

        <Card titulo="Tecnologias">
          <div className="flex flex-wrap gap-2">
            {perfil.tecnologias.map((item) => (
              <Badge key={item} variant="info">
                {item}
              </Badge>
            ))}
          </div>
        </Card>

        <Card titulo="Soft skills">
          <div className="flex flex-wrap gap-2">
            {perfil.softSkills.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </Card>

        <Card titulo="Experiências e atividades">
          <ul className="list-disc space-y-1 pl-5 text-sm text-gray-600 dark:text-gray-300">
            {perfil.experiencias.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>

        <Card titulo="Objetivo profissional">
          <p className="text-sm text-gray-600 dark:text-gray-300">{perfil.objetivo}</p>
        </Card>
      </div>
    </section>
  )
}

export default Sobre
