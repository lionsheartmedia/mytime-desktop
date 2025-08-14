import installExtension, { VUEJS3_DEVTOOLS } from 'electron-devtools-installer'
import { is } from '@electron-toolkit/utils'

export function registerVueDevTools() {
    if (!is.dev) {
        return
    }
    installExtension(VUEJS3_DEVTOOLS)
        .then((name) => console.log(`Added Extension:  ${name}`))
        .catch((err) => console.log('An error occurred: ', err))
}
