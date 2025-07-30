
import 'reflect-metadata';
import dotenv from 'dotenv';
import { App } from './app';
import { initializeDatabase } from './config/database';
import { createDefaultAdmin } from './utils/createAdmin';
import { Container } from 'typedi';
import { useContainer } from 'typeorm';

useContainer(Container); 


dotenv.config();


async function bootstrap(): Promise<void> {
  try {
    // Initialize database connection
    console.log('Initializing database connection...');
    await initializeDatabase();
    await createDefaultAdmin();

    // Create and start the application
    const app = new App();
    const port = parseInt(process.env.PORT || '3000');

    // Start server
    app.listen(port);

  } catch (error) {
    console.error('Failed to start the application:', error);
    process.exit(1);
  }
}

bootstrap(); 