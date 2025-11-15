const { app, BrowserWindow, shell } = require('electron')
const path = require('path')
const { spawn } = require('child_process')
const net = require('net')

let mainWindow = null
let nextProcess = null
const PORT = 3000
const HOST = 'localhost'

// Função para verificar se a porta está disponível
function isPortAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer()
    server.listen(port, () => {
      server.once('close', () => resolve(true))
      server.close()
    })
    server.on('error', () => resolve(false))
  })
}

// Função para aguardar o servidor estar pronto
function waitForServer(url, maxAttempts = 30) {
  return new Promise((resolve, reject) => {
    let attempts = 0
    
    const checkServer = () => {
      attempts++
      const client = net.createConnection(PORT, HOST, () => {
        client.end()
        resolve()
      })
      
      client.on('error', () => {
        if (attempts >= maxAttempts) {
          reject(new Error('Servidor não iniciou a tempo'))
        } else {
          setTimeout(checkServer, 1000)
        }
      })
    }
    
    checkServer()
  })
}

// Criar janela do aplicativo
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 700,
    frame: true,
    backgroundColor: '#0a0a0a',
    icon: path.join(__dirname, 'Logo_Creator_Hub.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      webSecurity: true,
    },
    show: false, // Não mostrar até carregar
  })

  // Carregar a aplicação
  mainWindow.loadURL(`http://${HOST}:${PORT}`)

  // Mostrar janela quando pronta
  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
    mainWindow.focus()
  })

  // Abrir links externos no navegador
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  // Fechar aplicação quando janela for fechada
  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

// Iniciar servidor Next.js
function startNextServer() {
  return new Promise((resolve, reject) => {
    console.log('Iniciando servidor Next.js...')
    
    // Verificar se já existe build standalone
    const buildPath = path.join(__dirname, '.next')
    const standalonePath = path.join(buildPath, 'standalone')
    const serverScriptPath = path.join(__dirname, 'server.js')
    
    let serverScript = serverScriptPath
    let workingDir = __dirname
    
    // Se existe build standalone, usar ele
    if (require('fs').existsSync(standalonePath)) {
      const standaloneServer = path.join(standalonePath, 'server.js')
      if (require('fs').existsSync(standaloneServer)) {
        serverScript = standaloneServer
        workingDir = standalonePath
      }
    }
    
    console.log(`Usando servidor: ${serverScript}`)
    console.log(`Working directory: ${workingDir}`)
    
    // Iniciar processo Next.js
    nextProcess = spawn('node', [serverScript], {
      cwd: workingDir,
      env: {
        ...process.env,
        PORT: PORT.toString(),
        NODE_ENV: 'production',
        HOST: HOST,
      },
      stdio: 'pipe',
    })

    nextProcess.stdout.on('data', (data) => {
      console.log(`Next.js: ${data}`)
    })

    nextProcess.stderr.on('data', (data) => {
      console.error(`Next.js Error: ${data}`)
    })

    nextProcess.on('error', (error) => {
      console.error('Erro ao iniciar Next.js:', error)
      reject(error)
    })

    nextProcess.on('exit', (code) => {
      if (code !== null && code !== 0) {
        console.error(`Next.js encerrou com código ${code}`)
      }
    })

    // Aguardar servidor estar pronto
    waitForServer(`http://${HOST}:${PORT}`, 60)
      .then(() => {
        console.log('Servidor Next.js pronto!')
        resolve()
      })
      .catch((error) => {
        console.error('Erro ao aguardar servidor:', error)
        reject(error)
      })
  })
}

// Aplicação pronta
app.whenReady().then(async () => {
  try {
    // Verificar se a porta está disponível
    if (!(await isPortAvailable(PORT))) {
      console.warn(`Porta ${PORT} já está em uso, tentando usar outra...`)
    }

    // Iniciar servidor Next.js
    await startNextServer()

    // Criar janela
    createWindow()

    // Reabrir janela no macOS quando clicar no dock
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createWindow()
      }
    })
  } catch (error) {
    console.error('Erro ao iniciar aplicação:', error)
    app.quit()
  }
})

// Fechar quando todas as janelas forem fechadas (exceto no macOS)
app.on('window-all-closed', () => {
  if (nextProcess) {
    nextProcess.kill()
    nextProcess = null
  }
  
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// Limpar ao fechar
app.on('before-quit', () => {
  if (nextProcess) {
    nextProcess.kill()
    nextProcess = null
  }
})

