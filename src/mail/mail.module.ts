import { DynamicModule, Module } from "@nestjs/common";
import { MAIL_OPTIONS, MailAsyncOptions, MailOptions } from "./mail.constant";
import { MailService } from "./mail.service";

// @Module({
//     providers:[
//         {
//             provide: MAIL_OPTIONS,
//             useValue: { from: 'reports@example.com'} satisfies MailOptions
//         },
//         MailService
//     ],
//     exports: [MailService],
// })
@Module({})
export class MailModule {
    static forRoot(options: MailOptions): DynamicModule {
        return {
            module: MailModule,
            providers:[
                { 
                    provide: MAIL_OPTIONS, 
                    //Use useValue
                    useValue:options 
                },
                MailService
            ],
            exports:[ MailService ]
        }
    }

    static forRootAsync(options: MailAsyncOptions): DynamicModule {
        return {
            module: MailModule,
            imports: options.imports ?? [],
            providers: [
                {
                    provide : MAIL_OPTIONS,
                    //Use useFactory
                    useFactory: options.useFactory,
                    inject: options.inject ?? []
                },
                MailService
            ],
            exports:[MailService]
        }
    }
}