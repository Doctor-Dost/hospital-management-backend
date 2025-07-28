

import express, {Application }from 'express';


export class App {

    public app : Application;

    constructor() {
        this.app = express();
        this.initializeMiddlewares();
    }


    private initializeMiddlewares() : void{
        this.app.use(express.json());
    }

    public getApp(): Application {
      return this.app;
     }

    public listen(port: number): void {
        this.app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
        console.log(`API Documentation available at http://localhost:${port}/api`);
      });
    }



}