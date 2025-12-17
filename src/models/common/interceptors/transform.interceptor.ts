
import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { message } from '../constant';
import { MESSAGES } from '@nestjs/core/constants';

export interface Response<T> {
    data: T;
    message: string;
    success: boolean;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, Response<T>> {
    intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
        return next.handle().pipe(map((response: any) => ({
            success: true,
            data: response.data,
            message: response.message || "Done"
        })));
    }
}
