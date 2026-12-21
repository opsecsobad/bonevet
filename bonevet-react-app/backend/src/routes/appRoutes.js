import {handleFileOperation, demonstrateEventLoop} from "../controllers/systemController"

export async function runAppRoutes(route) {
    switch(route){
        case '/files':
        await handleFileOperation();
        break;
        
        case '/event-loop':
        demonstrateEventLoop();
        break;
        default:
        await handleFileOperation();
        demonstrateEventLoop();
        
    }
}
