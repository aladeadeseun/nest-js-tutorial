import { CallHandler, ExecutionContext, Injectable, NestInterceptor, StreamableFile } from "@nestjs/common";
import { map, Observable } from "rxjs";

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
        return next.handle().pipe(
			map((response) => {

				if (response instanceof StreamableFile) return response

				const msg = response?.message ?? 'Request successful'
				const success = response?.success ?? true
				
				if(response?.data){
					return {
						...response,
						message:msg,
						success
					}
				}

				return {
					success,
					message: msg,
					data: response,
				};
			}),
		);
    }
}