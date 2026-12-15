import { ModuleMetadata } from "@nestjs/common"

export type MailOptions = {
    from: string
}

export const MAIL_OPTIONS = Symbol('MAIL_OPTIONS')

export type MailAsyncOptions = {
    imports?: ModuleMetadata['imports'];
    inject?: Array<string | symbol | Function>;
    useFactory:(...dependencies: any[]) => MailOptions | Promise<MailOptions>
}