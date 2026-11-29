import chalk from 'chalk';

export function logInfo(message) {
    console.log(chalk.green(`INFO ${new Date().toLocaleTimeString()} - ${message}`))
    
}

export function logStep(stepTitle) {
    console.log(chalk.cyan.bold(`\n=== ${stepTitle} ===`))
}