import { type Event } from "../typings/index.js";
import { type Uta } from "./Uta.js";

export abstract class BaseEvent implements Event {
    public constructor(
        public client: Uta,
        public readonly name: Event["name"],
    ) {}

    public abstract execute(...args: any[]): any;
}

export type ExtendedEventConstructor = new (
    ...args: ConstructorParameters<typeof BaseEvent>
) => BaseEvent;
