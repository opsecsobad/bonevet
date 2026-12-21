import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const thisFile = fileURLToPath(import.meta.url)
const thisFolder = path.dirname(thisFile)
const envFilePath = path.join(thisFolder, '../../.env')

if (fs.existsSync(envFilePath)) {
    process.loadEnvFile(envFilePath)
}

let portNumber = 3000
if (process.env.PORT) {
    portNumber = Number(process.env.PORT)
}

let modelName = 'gemini-2.5-flash'
if (process.env.GEMINI_MODEL) {
    modelName = process.env.GEMINI_MODEL
}

export const config = {
    appName: 'Interrogation Room',
    port: portNumber,
    platform: process.platform,
    nodeVersion: process.version,
    geminiApiKey: process.env.GEMINI_API_KEY,
    geminiModel: modelName,
    databasePath: path.join(thisFolder, '../../data/interrogation.db'),
}
