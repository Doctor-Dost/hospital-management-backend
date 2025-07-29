import { BedStatus} from '../database/enums/BedStatus';

export interface IBed {
    bed_id: string;
    room_id: string;
    bed_number: string;
    status: BedStatus;
    created_at: Date;
    updated_at: Date;
    is_deleted: boolean;
}

export interface ICreateBed {
    room_id: string;
    bed_number: string;
    status: BedStatus;
}

export interface IUpdatedBed{
    room_id: string;
    bed_number?:string;
    status?:BedStatus;
    is_deleted?: boolean;
}