// Preload script para Electron (segurança)
const { contextBridge } = require('electron')

// Expor APIs seguras para o renderer
contextBridge.exposeInMainWorld('electron', {
  platform: process.platform,
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron,
  },
})


