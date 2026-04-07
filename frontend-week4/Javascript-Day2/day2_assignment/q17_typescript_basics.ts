/**
 * (a) Type Guard
 */
function isString(value: unknown): value is string {
  return typeof value === 'string';
}

/**
 * (b) Generic first and last
 */
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

function last<T>(arr: T[]): T | undefined {
  return arr.length > 0 ? arr[arr.length - 1] : undefined;
}

/**
 * (c) Type-safe event handler
 */
interface EventMap {
  click: { x: number; y: number };
  keypress: { key: string; code: number };
  submit: { formId: string };
}

function on<K extends keyof EventMap>(
  event: K, 
  callback: (data: EventMap[K]) => void
): void {
  console.log(`Attached listener for: ${event}`);
}

/**
 * (d) Generic ApiResponse & Factory
 */
interface ApiResponse<T> {
  data: T;
  status: number;
  success: boolean;
}

function createResponse<T>(data: T, status: number): ApiResponse<T> {
  return {
    data,
    status,
    success: status >= 200 && status < 300
  };
}




const input: unknown = "TypeScript";
if (isString(input)) console.log(input.toLowerCase());

on("click", (data) => console.log(data.x)); 

const userRes = createResponse({ id: 1, name: "Alice" }, 200);
console.log(userRes.data.name); 
console.log(userRes)