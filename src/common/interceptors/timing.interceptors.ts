import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { finalize, Observable, tap } from "rxjs";

@Injectable()
export class TimingInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
        const started = Date.now()

        return next.handle().pipe(
            tap({
                next: () => console.log(`[interceptor] successful result`),
                error: () => console.log(`[interceptor] downstream error`)
            }),
            finalize(() => console.log(`[inteceptor] finished in ${Date.now() - started}`))
        )
    }
}