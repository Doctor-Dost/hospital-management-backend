
import { Router } from 'express';
import { BedController } from '../controllers/bedController';

const bedRouter = Router();

bedRouter.post('/add', BedController.addBed);
bedRouter.get('/room/:roomId', BedController.getBedsByRoom);
bedRouter.get('/room/:roomId/available', BedController.getAvailableBeds);
bedRouter.post('/assign', BedController.assignBed);
bedRouter.put('/discharge/:patientId', BedController.dischargePatient);

export default bedRouter;


