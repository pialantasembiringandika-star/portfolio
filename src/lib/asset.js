// Mengubah 'assets/...' menjadi URL yang benar di lokal maupun GitHub Pages (/portfolio/)
export const asset = (path) => import.meta.env.BASE_URL + path
