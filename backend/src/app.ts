

import express, {Application }from 'express';
import authRoutes from './routes/auth.routes'
import patientRoutes from './routes/patient.routes'
import cookieParser from 'cookie-parser';
import bedRouter from './routes/bedRoutes';
import roomRoutes from './routes/roomRoutes';

export class App {

    public app : Application;

    constructor() {
        this.app = express();
        
        this.initializeMiddlewares();
        this.initializeRoutes();
    }


    private initializeMiddlewares() : void{
        this.app.use(express.json());
        this.app.use(cookieParser());
    }

    private initializeRoutes(): void{
      this.app.use('/api/patient', patientRoutes);
      this.app.use('/api/auth', authRoutes)
      this.app.use('/api/beds', bedRouter);
      this.app.use('/api/rooms', roomRoutes)
    }
    public getApp(): Application {
      return this.app;
     }

    public listen(port: number): void {
    this.app.listen(port, () => {
      console.log(`Server is running on port ${port}`)
    });


    
   }
}
