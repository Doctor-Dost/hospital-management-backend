

import express, {Application }from 'express';
import authRouter from './controllers/authController';
import doctorRoute from './controllers/doctorController';
import { authenticationToken, authorizeRoles, checkedPasswordUpdateRequired } from './middleware/authMiddleware';
import { UserRole } from './database/enums/UserRole';
import { Request, Response } from 'express';
import { AppDataSource } from './config/database';
import { User } from './database/models/User';
import { hashPassword } from './utils/authUtils';


export class App {

    public app : Application;

    constructor() {
        this.app = express();
        
        this.initializeMiddlewares();
         this.initializeRoutes();
    }


    private initializeMiddlewares() : void{
        this.app.use(express.json());
    }

    public getApp(): Application {
      return this.app;
     }

      private initializeRoutes(): void {
    // Health check endpoint (simple)
    this.app.get('/health', (_req, res) => {
      res.status(200).json({
        success: true,
        message: 'Server is running successfully',
      });
    });

    this.app.use('/api/auth', authRouter);
    this.app.use('/api/doctors', doctorRoute);

    this.app.get('/api/admin/dashboard',
      authenticationToken,
      authorizeRoles([UserRole.ADMIN]),
      (req: Request, res: Response) => {
        res.status(200).json({ message: `Welcome to the Admin Dashboard, ${req.user?.role || req.user?.userId}! This route verifies Admin authentication.` });
      }
    );

       this.app.get('/api/doctor/dashboard',
      authenticationToken,
      authorizeRoles([UserRole.DOCTOR]),
      checkedPasswordUpdateRequired, 
      (req: Request, res: Response) => {
        res.status(200).json({ message: `Welcome to your Doctor Dashboard, ${req.user?.userId}! This route verifies Doctor authentication and password update status.` });
      }
    );

       this.app.get('/api', (_req, res) => {
      res.status(200).json({
        message: 'Hospital Management Authentication API Endpoints',
        version: '1.0.0',
        endpoints: {
          auth: {
            'POST /api/auth/login': 'User login (Admin/Doctor)',
            'POST /api/auth/update-password': 'Update user password (Protected)',
          },
          doctors: {
            'POST /api/doctors': 'Admin adds a new doctor (Protected: Admin)',
            'GET /api/doctors': 'Get all doctors (Protected: Admin, Doctor)',
          },
          dashboards: {
            'GET /api/admin/dashboard': 'Admin Dashboard (Protected: Admin)',
            'GET /api/doctor/dashboard': 'Doctor Dashboard (Protected: Doctor, Password Update Required)',
          },
          health: {
            'GET /health': 'Health check endpoint',
          },
        },
      });
    });
}
    public async initializeDatabase(): Promise<void> {
    try {
     

   
      const userRepository = AppDataSource.getRepository(User);
      const adminEmail = 'admin@example.com';
      const adminPassword = 'admin_password_123'; 

     
      const existingAdmin = await userRepository.findOneBy({ email: adminEmail });

      if (!existingAdmin) {
        console.log('Creating initial admin user...');
        const hashedPassword = await hashPassword(adminPassword);

        const adminUser = userRepository.create({
          username: 'Super Admin',
          email: adminEmail,
          password_hash: hashedPassword,
          role: UserRole.ADMIN,
          needs_password_update: false, 
          is_deleted: false,
        });

        await userRepository.save(adminUser);
        console.log(`Initial Admin User created! Email: ${adminEmail}, Password: ${adminPassword}`);
      } else {
        console.log(`Admin user with email ${adminEmail} already exists. Skipping creation.`);
      }
      

    } catch (error) {
      console.error('Error during database initialization or admin creation:', error);
      process.exit(1); 
    }
  }

        
     
    public listen(port: number): void {
        this.app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
      });
    }



}