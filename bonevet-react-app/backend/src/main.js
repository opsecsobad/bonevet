import { config } from './config/config'
import { logInfo } from './utils/logger.js'
import { runAppRoutes } from './routes/appRoutes'


async function bootstrap() {
        
    logInfo(`Po starton ${config.appName} ne Node ${config.nodeVersion}  (${config.platform})`)
    await runAppRoutes('/all')
}

bootstrap();