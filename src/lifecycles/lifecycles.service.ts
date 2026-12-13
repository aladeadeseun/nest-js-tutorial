import { BeforeApplicationShutdown, Injectable, Logger, OnApplicationBootstrap, OnApplicationShutdown, OnModuleDestroy, OnModuleInit } from '@nestjs/common';

@Injectable()
export class LifecyclesService implements OnModuleInit, 
    OnApplicationBootstrap, 
    OnModuleDestroy, 
    BeforeApplicationShutdown,
    OnApplicationShutdown {

    private readonly logger = new Logger(LifecyclesService.name)
    private timer?:ReturnType<typeof setInterval>
    private acceptingWork = false
    private tick: number = 0;

    // Nest js calls this method after the module has been initiated
    onModuleInit() {
        this.logger.log(`1. onModuleInit: host module dependencies have been resolved.`)    
    }

    //Nest js calls this method after the application has been initialized
    onApplicationBootstrap() {
        this.acceptingWork = true
        this.timer = setInterval(()=>{
            this.tick++
            this.logger.log(`Background Timer Tick ${this.tick}`)
        }, 5000)
        this.logger.log(`2. onApplicationBootstrap: Nest application is ready`)

        this.logger.log(`Demo process PID: ${process.pid}`)
    }

    // This is the first shutdown phase and is called when the module is being destroyed.
    //Here we can stop accepting work and clean up any resources
    onModuleDestroy() {
        this.acceptingWork = false

        if(this.timer){
            clearInterval(this.timer)
            this.timer = undefined
        }

        this.logger.log(
            `3. onModuleDestroy: Stopped accepting work and the timer stopped.`
        )
    }

    //Run after onModuleDestroy, before application shutdown
    //signal can be SIGINT, SIGNTERM, and undefined
    beforeApplicationShutdown(signal?: string) {
        this.logger.log(`4. beforeApplicationShutdown: Signal received: signal = ${signal ?? "app.close()"}`)
    }


    //Runs after beforeApplicationShutdown, before application shutdown
    onApplicationShutdown(signal?: string) {
        this.logger.log(`5. onApplicationShutdown: Signal received: signal = ${signal ?? "app.close()"}`)
    }

    snapshot(){
        return {
            pid:process.pid,
            acceptingWork:this.acceptingWork,
            timerActive: this.timer !== undefined,
            ticks:this.tick
        }
    }
}
