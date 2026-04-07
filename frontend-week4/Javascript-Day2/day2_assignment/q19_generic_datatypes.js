"use strict";
class Stack {
    items = [];
    push(item) {
        this.items.push(item);
    }
    pop() {
        if (this.items.length) {
            return this.items.pop();
        }
        else {
            throw Error("Empty list");
        }
    }
    peek() {
        if (this.items.length) {
            return this.items[this.items.length - 1];
        }
        else {
            throw Error("Empty List");
        }
    }
    isEmpty() {
        return this.items.length === 0;
    }
    size() {
        return this.items.length;
    }
    toArray() {
        return [...this.items];
    }
}
//  set, get, has, delete, keys, values, 
//  entries, forEach 
class Dictionary {
    dict = {};
    set(key, value) {
        this.dict[String(key)] = value;
    }
    get(key) {
        const k = String(key);
        if (k in this.dict) {
            return this.dict[k];
        }
        throw new Error("No key available");
    }
    has(key) {
        return String(key) in this.dict;
    }
    delete(key) {
        delete this.dict[String(key)];
    }
    keys() {
        return Object.keys(this.dict);
    }
    values() {
        return Object.values(this.dict);
    }
    entries() {
        return Object.entries(this.dict);
    }
    forEach(callback) {
        for (const key in this.dict) {
            callback(this.dict[key], key);
        }
    }
}
const ok = (value) => ({ ok: true, value });
const err = (error) => ({ ok: false, error });
const ResultUtils = {
    unwrap(res) {
        if (res.ok)
            return res.value;
        throw new Error(`Unwrap failed: ${res.error}`);
    },
    map(res, fn) {
        return res.ok ? ok(fn(res.value)) : res;
    },
    flatMap(res, fn) {
        return res.ok ? fn(res.value) : res;
    }
};
// 1. Stack Usage
const numStack = new Stack();
numStack.push(10);
console.log(numStack.peek()); 
// 2. Dictionary Usage
const ageDict = new Dictionary();
ageDict.set("Alice", 30);
console.log(ageDict.get("Alice"));

const initial = ok(10);

const doubled = ResultUtils.map(initial, n => n * 2); 
const final = ResultUtils.unwrap(doubled);
// 4. Result Logic (The "Error Path")
const failure = err("Database timeout");
// ResultUtils.unwrap(failure); 
