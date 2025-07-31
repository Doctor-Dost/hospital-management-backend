
import { Router } from 'express';
import { RoomController } from '../controllers/RoomController';

const roomRouter = Router();

roomRouter.post('/add', RoomController.addRoom);
roomRouter.get('/', RoomController.getAllRooms);
roomRouter.get('/:roomId', RoomController.getRoomById);
roomRouter.put('/soft-delete/:roomId', RoomController.deleteRoom);

export default roomRouter;
