function Card({ titulo, destaque, children }) {
  return (
    <article className="flex flex-col rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
      {(titulo || destaque) && (
        <div className="mb-2 flex items-start justify-between gap-2">
          {titulo && (
            <h2 className="text-lg font-semibold text-indigo-600 dark:text-indigo-300">
              {titulo}
            </h2>
          )}
          {destaque}
        </div>
      )}
      {children}
    </article>
  )
}

export default Card
