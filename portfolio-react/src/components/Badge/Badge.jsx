const variants = {
  default: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100',
  info: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
  success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
  warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100',
}

function Badge({ children, variant = 'default' }) {
  const classes = [
    'inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold',
    variants[variant] ?? variants.default,
  ].join(' ')

  return <span className={classes}>{children}</span>
}

export default Badge
