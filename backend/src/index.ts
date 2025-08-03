
import 'reflect-metadata';
import dotenv from 'dotenv';
import { App } from './app';
import { initializeDatabase } from './config/database';
import { createDefaultAdmin } from './utils/createAdmin';


dotenv.config();


async function bootstrap(): Promise<void> {
  try {
    console.log('Initializing database connection...');
    await initializeDatabase();
    await createDefaultAdmin();

    
    const app = new App();
    const port = parseInt(process.env.PORT || '3000');

   
    app.listen(port);

  } catch (error) {
    console.error('Failed to start the application:', error);
    process.exit(1);
  }
}

bootstrap(); 