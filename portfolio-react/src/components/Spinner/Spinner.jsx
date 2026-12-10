function Spinner() {
  return (
    <div className="flex flex-col items-center gap-3 py-10" role="status">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
      <p className="text-gray-600 dark:text-gray-300">Carregando...</p>
    </div>
  )
}

export default Spinner
