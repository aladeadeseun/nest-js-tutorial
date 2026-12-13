import { Global, Module } from "@nestjs/common";
import { ClockService } from "./clock.service";

/**
 * Decorator that makes a module global-scoped.
 * Once imported into any module, a global-scoped module will be visible in all modules. 
 * Thereafter, modules that wish to inject a service exported from a global module do 
 * not need to import the provider module.
 */
@Global()
@Module({
    providers:[ClockService],
    exports:[ClockService]
})
export default class ClockModule{}