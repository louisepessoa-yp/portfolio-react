// Classes completas (sem concatenar nomes) para o Tailwind detectá-las no build.
const variants = {
  primary:
    'bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-400',
  secondary:
    'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-400',
}

const sizes = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}

// "as" permite renderizar outro elemento (ex.: Link ou a) com o visual de botão.
function Button({
  as: Componente = 'button',
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  ...resto
}) {
  const classes = [
    'inline-block rounded-md text-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900',
    variants[variant] ?? variants.primary,
    sizes[size] ?? sizes.md,
    disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
  ].join(' ')

  const propsDeBotao = Componente === 'button' ? { type: resto.type ?? 'button', disabled } : {}

  return (
    <Componente className={classes} {...resto} {...propsDeBotao}>
      {children}
    </Componente>
  )
}

export default Button
