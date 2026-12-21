import { config } from './config/config.js'
import { logInfo, logError } from './utils/logger.js'
import { app } from './app.js'

function bootstrap() {
    logInfo(`Po starton ${config.appName} ne Node ${config.nodeVersion} (${config.platform})`)

    if (!config.geminiApiKey) {
        logError('GEMINI_API_KEY is empty. Put your key in backend/.env')
    }

    app.listen(config.port, function (error) {
        if (error) {
            logError('Could not start the backend: ' + error.message)
            process.exit(1)
        }
        logInfo('Backend is running on http://localhost:' + config.port)
    })
}

bootstrap()
