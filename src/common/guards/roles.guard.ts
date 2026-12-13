import { CanActivate, ExecutionContext, ForbiddenException, Injectable, Logger, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Observable } from "rxjs";
import { AuthenticatedRequest, DemoUser } from "../types/authenticated-request";
import { ROLES_KEY } from "../decorators/roles.decorator";

@Injectable()
export default class RolesGuard implements CanActivate{
    
    private readonly logger = new Logger(RolesGuard.name)

    constructor(
        private readonly reflector: Reflector
    ){}

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {

        const roles = this.reflector.getAllAndOverride<DemoUser['role'][]>(
            ROLES_KEY,
            [context.getHandler(), context.getClass()]
        )

        if(!roles?.length) return true
        
        this.logger.log(`[GUARD]: roles`)    

        const request = context.switchToHttp().getRequest<AuthenticatedRequest>()

        const userRole = request.user?.role

        if(!userRole || !roles.includes(userRole)){
            throw new ForbiddenException("You are not authorized to access resources")
        }
        
        return true
    }
}