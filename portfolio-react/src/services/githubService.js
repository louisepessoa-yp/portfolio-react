import { get } from './api'

export function listarRepositorios(usuario, { signal } = {}) {
  return get(`/users/${encodeURIComponent(usuario)}/repos?sort=updated&per_page=9`, { signal })
}
