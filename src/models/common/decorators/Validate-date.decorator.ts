import { registerDecorator, ValidationArguments, ValidationOptions } from "class-validator";
import { DiscountType } from "../types";

export function IsValidDate(validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            name: "isValidDiscount",
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            validator: {
                validate(value: any, args: ValidationArguments) {
                    const obj = args.object as any;
                    const { fromDate } = obj;

                    if (fromDate > value) {
                        return false;
                    }


                    return true;
                },
                defaultMessage(args: ValidationArguments) {
                    const obj = args.object as any;
                    const { fromDate, toDate } = obj;

                    if (fromDate > toDate) {
                        return "to date cannot exceed from date"
                    }
                    return "Invalid to date"
                }
            },
        });
    }
}