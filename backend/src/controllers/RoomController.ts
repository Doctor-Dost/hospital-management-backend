
import { Request, Response } from 'express';
import { Container } from 'typedi';
import { RoomService } from '../services/RoomService';

export class RoomController {

  static async addRoom(req: Request, res: Response) {
    try {
      const room = await Container.get(RoomService).addRoom(req.body);
      // console.log("Payload received:", req.body);
      res.status(201).json(room);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }

  
   static async getAllRooms(req: Request, res: Response) {
    try {
      const rooms = await Container.get(RoomService).getAllRooms();
      res.status(200).json(rooms);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  }

   static async getRoomById(req: Request, res: Response) {
    try {
      const room = await Container.get(RoomService).getRoomById(req.params.roomId);
      res.status(200).json(room);
    } catch (err: any) {
      res.status(404).json({ message: err.message });
    }
  }

   static async deleteRoom(req: Request, res: Response) {
    try {
      const result = await Container.get(RoomService).deleteRoom(req.params.roomId);
      res.status(200).json(result);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }
}
