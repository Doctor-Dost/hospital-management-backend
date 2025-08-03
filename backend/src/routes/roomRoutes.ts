import { Router } from 'express';
import { RoomController } from '../controllers/RoomController';
import { AuthMiddleware } from '../middleware/authMiddleware';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { UserRole } from '../database/enums/UserRole';


const roomRouter = Router();

roomRouter.post('/add', AuthMiddleware,
  authorizeRoles(UserRole.ADMIN), RoomController.addRoom);

roomRouter.get('/', AuthMiddleware,
  authorizeRoles(UserRole.ADMIN), RoomController.getAllRooms);


roomRouter.get('/:roomId', 
  AuthMiddleware,
  authorizeRoles(UserRole.ADMIN), 
  RoomController.getRoomById);


roomRouter.put('/soft-delete/:roomId', AuthMiddleware,
  authorizeRoles(UserRole.ADMIN), RoomController.deleteRoom);

export default roomRouter;
