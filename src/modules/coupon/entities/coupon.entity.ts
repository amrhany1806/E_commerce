import { Types } from "mongoose";
import { DiscountType } from "@models/common/types";

export class Coupon {


    code: string;
    discountAmount: number;
    discountType: DiscountType;
    fromDate: Date;
    active: boolean;
    usedBy: Types.ObjectId[];
    createdBy: Types.ObjectId;
    updatedBy: Types.ObjectId;
    toDate: Date;
    assignedTo: Types.ObjectId[]
    
}
