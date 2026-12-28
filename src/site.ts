// The WordPress template supplies these URLs. Standalone Vite keeps its defaults.
const root = typeof document === 'undefined' ? null : document.getElementById('root')
export const asset = (path: string) => (root?.dataset.assets ?? '') + path
export const estimateUrl = root?.dataset.estimate || '/api/estimate'
export const nativeContent = root?.querySelector('#main[data-native]')?.innerHTML
export const pageContent = root?.querySelector('#wp-page-content')?.innerHTML
export const serviceIntro = root?.querySelector('[data-service-intro]')?.innerHTML
export const serviceImage = root?.querySelector('[data-service-image]')?.innerHTML
