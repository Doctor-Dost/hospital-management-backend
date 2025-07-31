
import { Request, Response } from 'express';
import { Container } from 'typedi';
import { BedService } from '../services/bed.service';

export class BedController {
  static async addBed(req: Request, res: Response) {
    try {
      const { room_id, bed_number } = req.body;
      const bed = await Container.get(BedService).addBedToRoom(room_id,  bed_number );
      res.status(201).json(bed);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }

  static async getBedsByRoom(req: Request, res: Response) {
    try {
      const beds = await Container.get(BedService).getBedsByRoom(req.params.roomId);
      res.status(200).json(beds);
    } catch (err: any) {
      res.status(404).json({ message: err.message });
    }
  }

  static async getAvailableBeds(req: Request, res: Response) {
    try {
      const beds = await Container.get(BedService).getAvailableBedsByRoom(req.params.roomId);
      res.status(200).json(beds);
    } catch (err: any) {
      res.status(404).json({ message: err.message });
    }
  }

  static async assignBed(req: Request, res: Response) {
    try {
      const { bed_id, patient_id } = req.body;
      const result = await Container.get(BedService).assignBedToPatient(bed_id, patient_id);
      res.status(200).json(result);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }

  static async dischargePatient(req: Request, res: Response) {
    try {
      const { patientId } = req.params;
      const result = await Container.get(BedService).dischargePatient(patientId);
      res.status(200).json(result);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }
}
