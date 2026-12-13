import { createParamDecorator, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { AuthenticatedRequest, DemoUser } from "../types/authenticated-request";

export const CurrentUser = createParamDecorator((data: keyof DemoUser | undefined, context: ExecutionContext)=>{
    const { user } = context.switchToHttp().getRequest<AuthenticatedRequest>()

    if(!user) throw new UnauthorizedException()

    return data ? user[data] : user
})