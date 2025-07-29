
import 'reflect-metadata';
import dotenv from 'dotenv';
import { App } from './app';
import { initializeDatabase } from './config/database';
<<<<<<< HEAD
=======

>>>>>>> feature/models


dotenv.config();

async function bootstrap(): Promise<void> {
  try {
    // Initialize database connection
<<<<<<< HEAD
    // console.log('🔄 Initializing database connection...');
=======
    console.log('🔄 Initializing database connection...');
>>>>>>> feature/models
    await initializeDatabase();

    // Create and start the application
    const app = new App();
    const port = parseInt(process.env.PORT || '3000');

    // Start server
    app.listen(port);

  } catch (error) {
<<<<<<< HEAD
    console.error(' Failed to start the application:', error);
=======
    console.error('Failed to start the application:', error);
>>>>>>> feature/models
    process.exit(1);
  }
}

bootstrap(); 