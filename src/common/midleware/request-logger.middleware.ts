import { Injectable, Logger, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";

/**
 * The middleware get called before the controller
 */
@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
    private logger = new Logger(RequestLoggerMiddleware.name)
    use(req: Request, _res:Response, next: NextFunction){
        this.logger.log(`[middleware] ${req.method} ${req.originalUrl}`)
        next()
    }
}