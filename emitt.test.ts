import { expect, test } from "bun:test";
import Emitt, { createEmitt } from "./src";

test("should create a new event bus via factory", () => {
    const bus = createEmitt();
    expect(bus).toBeDefined();
});

test("should create a new event bus via constructor", () => {
    const bus = new Emitt();
    expect(bus).toBeDefined();
});

test("should add a listener to an event", () => {
    const bus = createEmitt();
    bus.on("test", () => null);
    expect(bus.listenerCount("test")).toBe(1);
});

test("should listen for a single event", () => {
    const bus = createEmitt();
    bus.once("test", () => null);
    bus.emit("test");
    expect(bus.listenerCount("test")).toBe(0);
});

test("should remove all listeners from an event", () => {
    const bus = createEmitt();
    bus.on("test", () => 1);
    bus.on("test", () => 2);
    bus.on("test", () => 3);
    bus.removeAll("test");
    expect(bus.listenerCount("test")).toBe(0);
});

test("should return the event names", () => {
    const bus = createEmitt();
    bus.on("test", () => null);
    bus.on("test2", () => null);
    expect(bus.eventNames()).toEqual(["test", "test2"]);
});

test("should return the listeners for an event", () => {
    const bus = createEmitt();
    const fn1 = () => 1;
    const fn2 = () => 2;
    const fn3 = () => 3;

    bus.on("test", fn1);
    bus.on("test", fn2);
    bus.on("test", fn3);

    expect(bus.listeners("test")).toEqual([fn1, fn2, fn3]);
});
