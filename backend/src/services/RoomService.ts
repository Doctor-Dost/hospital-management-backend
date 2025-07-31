// services/RoomService.ts
// import { AppDataSource } from '../config/data-source';
import { AppDataSource } from '../config/database';
import { Room } from '../database/models/Room';
import { Service } from 'typedi';

@Service()
export class RoomService {
  private roomRepo = AppDataSource.getRepository(Room);

  async addRoom(data: Partial<Room>) {

    const room = this.roomRepo.create({
      room_number: data.room_number,
      ward_name: data.ward_name,
      room_type: data.room_type 
    });

    return await this.roomRepo.save(room);
  }

 
  async getAllRooms() {
    return await this.roomRepo.find({where: { is_deleted: false }, relations: ['beds'] });
  }


  async getRoomById(room_id: string) {
    const room = await this.roomRepo.findOne({ where: { room_id, is_deleted: false }, relations: ['beds']});
    if (!room) throw new Error('Room not found');
    return room;
  }

 
  async deleteRoom(room_id: string) {
    const room = await this.roomRepo.findOneBy({ room_id });
    if (!room) throw new Error('Room not found');
    room.is_deleted = true;
    return await this.roomRepo.save(room);
  }
}
