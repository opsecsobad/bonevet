import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { logInfo, logStep } from '../utils/logger'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const logFileToPath = path.join(__dirname, '../../data/logs.txt')

export async function handleFileOperation() {
    logStep('Aktiviteti 1: Modeulet fs dhe path')
    
    await fs.mkdir(path.dirname(logFileToPath), {recursive: true})
    
    const content = `Regjistrimi i ri ne: ${new Date().toISOString()}\n`
    await fs.appendFile(logFileToPath, content, 'utf-8')
    
    console.log('Permbajtja e skedarit:\n' + savedData.trim())
        
}

export function demonstrateEventLoop(){
    logStep('Aktiviteti 2: Event loop (sync and async)')
    
    console.log('1. Hapi i pare (Sync - executohet meniher)')
    
    setTimeout(()=>{
    console.log('3. Hapi i trete (Async - Callback pas 1 sekonde ne event loop)')
    }, 1000)
    
    console.log('2. Hapi i dyte (sync - nuk bllokohet nga timeout)')
    
}