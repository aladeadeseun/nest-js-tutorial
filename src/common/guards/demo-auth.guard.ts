import { CanActivate, ExecutionContext, Injectable, Logger, UnauthorizedException } from "@nestjs/common";
import { Observable } from "rxjs";
import { AuthenticatedRequest } from "../types/authenticated-request";
import { Reflector } from "@nestjs/core";
import { IS_PUBLIC } from "../decorators/public.decorator";

@Injectable()
export class DemoAuthGuard implements CanActivate {
    private readonly logger = new Logger(DemoAuthGuard.name)

    constructor(
        private readonly reflector: Reflector
    ){}

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        
        this.logger.log("[guards]: DEMO AUTH GUARD")

        const isPublic = this.reflector.getAllAndOverride<boolean>(
            IS_PUBLIC,
            [context.getHandler(), context.getClass()]
        )

        if(isPublic) return true

        const request = context.switchToHttp().getRequest<AuthenticatedRequest>()

        const credential = request.headers.authorization

        if(credential === "Bearer demo-admin"){
            request.user = {
                id:1,
                role:"admin"
            }

            return true
        }

        if(credential === "Bearer demo-member"){
            request.user = {
                id:2,
                role:"member"
            }

            return true
        }
        throw new UnauthorizedException({message:"Invalid credentials"})
    }
}