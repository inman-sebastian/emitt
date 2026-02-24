export type EventMap = Record<PropertyKey, unknown[]>;

type EventKey<E extends EventMap> = Extract<keyof E, PropertyKey>;

type Listener<Args extends unknown[]> = (...args: Args) => void;

type EventsStore = Record<string, Listener<unknown[]>[]>;

class Emitt<E extends EventMap = Record<string, unknown[]>> {
    private events: EventsStore = {};

    constructor() {
        this.events = {};
    }

    public on<K extends EventKey<E>>(event: K, listener: Listener<E[K]>): this {
        const key = String(event);
        const existing = this.events[key];
        if (existing) {
            existing.push(listener as Listener<unknown[]>);
        } else {
            this.events[key] = [listener as Listener<unknown[]>];
        }
        return this;
    }

    public once<K extends EventKey<E>>(event: K, listener: Listener<E[K]>): this {
        const wrapped: Listener<E[K]> = (...args) => {
            this.off(event, wrapped);
            listener(...args);
        };
        return this.on(event, wrapped);
    }

    public off<K extends EventKey<E>>(event: K, listener: Listener<E[K]>): this {
        const key = String(event);
        const existing = this.events[key];
        if (!existing || existing.length === 0) {
            return this;
        }

        const index = existing.indexOf(listener as Listener<unknown[]>);
        if (index !== -1) {
            existing.splice(index, 1);
            if (existing.length === 0) {
                const next: EventsStore = {};
                for (const k of Object.keys(this.events)) {
                    if (k !== key) next[k] = this.events[k];
                }
                this.events = next;
            }
        }

        return this;
    }

    public emit<K extends EventKey<E>>(event: K, ...args: E[K]): boolean {
        const key = String(event);
        const listeners = this.events[key];
        if (!listeners || listeners.length === 0) {
            return false;
        }

        const snapshot = listeners.slice();
        for (let i = 0; i < snapshot.length; i++) {
            snapshot[i](...(args as unknown[]));
        }

        return true;
    }

    public removeAll(event?: EventKey<E>): this {
        if (event === undefined) {
            this.events = {};
        } else {
            const key = String(event);
            const next: EventsStore = {};
            for (const k of Object.keys(this.events)) {
                if (k !== key) next[k] = this.events[k];
            }
            this.events = next;
        }
        return this;
    }

    public listenerCount(event: EventKey<E>): number {
        const listeners = this.events[String(event)];
        return listeners ? listeners.length : 0;
    }

    public listeners(event: EventKey<E>): Listener<E[keyof E]>[] {
        const listeners = this.events[String(event)] ?? [];
        return listeners.slice() as Listener<E[keyof E]>[];
    }

    public eventNames(): EventKey<E>[] {
        return Object.keys(this.events) as EventKey<E>[];
    }
}

export const createEmitt = <E extends EventMap = Record<string, unknown[]>>() =>
    new Emitt<E>();

export default Emitt;
