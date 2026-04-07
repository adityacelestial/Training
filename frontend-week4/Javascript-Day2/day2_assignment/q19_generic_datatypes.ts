
class Stack<T>{
    private items:T[]=[];

    push(item:T):void{
        this.items.push(item)
    }

    pop():T|undefined{
        if(this.items.length)
        {
            return this.items.pop()
        }
        else{
            throw Error("Empty list")
        }

    }

    peek():T|undefined{
        if(this.items.length)
        {
            return this.items[this.items.length-1];
        }
        else{
            throw Error("Empty List")
        }
    }

    isEmpty():boolean{

        return this.items.length===0

    }
    size():number{
        return this.items.length
    }
    toArray():T[]{
        return [...this.items]
    }
    
}

//  set, get, has, delete, keys, values, 
//  entries, forEach 

class Dictionary<K extends string | number, V> {
  private dict: Record<string, V> = {};

  set(key: K, value: V): void {
    this.dict[String(key)] = value;
  }

  get(key: K): V {
    const k = String(key);

    if (k in this.dict) {
      return this.dict[k];
    }

    throw new Error("No key available");
  }

  has(key: K): boolean {
    return String(key) in this.dict;
  }

  delete(key: K): void {
    delete this.dict[String(key)];
  }

  keys(): string[] {
    return Object.keys(this.dict);
  }

  values(): V[] {
    return Object.values(this.dict);
  }

  entries(): [string, V][] {
    return Object.entries(this.dict);
  }

  forEach(callback: (value: V, key: string) => void): void {
    for (const key in this.dict) {
      callback(this.dict[key], key);
    }
  }
}


type Result<T, E> = 
  | { ok: true; value: T } 
  | { ok: false; error: E };

// Helper factories
const ok = <T, E>(value: T): Result<T, E> => ({ ok: true, value });
const err = <T, E>(error: E): Result<T, E> => ({ ok: false, error });


const ResultUtils = {
  unwrap<T, E>(res: Result<T, E>): T {
    if (res.ok) return res.value;
    throw new Error(`Unwrap failed: ${res.error}`);
  },

  map<T, E, U>(res: Result<T, E>, fn: (val: T) => U): Result<U, E> {
    return res.ok ? ok(fn(res.value)) : res;
  },

  flatMap<T, E, U>(res: Result<T, E>, fn: (val: T) => Result<U, E>): Result<U, E> {
    return res.ok ? fn(res.value) : res;
  }
};


// 1. Stack Usage
const numStack = new Stack<number>();
numStack.push(10);
console.log(numStack.peek()); // 10

// 2. Dictionary Usage
const ageDict = new Dictionary<string, number>();
ageDict.set("Alice", 30);
console.log(ageDict.get("Alice")); // 30


const initial = ok<number, string>(10);


const doubled = ResultUtils.map(initial, n => n * 2); // Result<20, string>
const final = ResultUtils.unwrap(doubled); // 20
console.log(doubled)
console.log(final)
// 4. Result Logic (The "Error Path")
const failure = err<number, string>("Database timeout");
// ResultUtils.unwrap(failure); 
console.log(failure)