// OK.ru Video — temporary stub; full v1.2.7 is in release assets / artifacts.
// Reinstall from Plugin-OkRu-1.2.7.zip if this stub is still present.
export async function home() { return { rows: [] }; }
export async function search() { return { items: [] }; }
export async function resolve() { throw kino.error('unavailable', 'stub', { userMessage: 'Actualiza el plugin a v1.2.7 desde el zip o el repositorio.' }); }
