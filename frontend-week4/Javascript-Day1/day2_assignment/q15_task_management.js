
// Q15. Class — Task Manager

// Topics: ES6 Classes, Private Fields, Getters, Static Methods


// Problem Statement:

// Create a TaskManager class with a private #tasks array and a private #nextId counter.


// Input:

// const tm = TaskManager.fromJSON('[{"title":"Setup env","priority":"high"}]');

// tm.addTask("Write tests", "medium");

// tm.addTask("Deploy app", "low");

// tm.completeTask(1);

// console.log(tm.taskCount);

// console.log(tm.getTasks("pending"));

// console.log(tm.getTasks());

// tm.removeTask(999);


// Output:

// 3

// [

// { id: 2, title: "Write tests", priority: "medium", status: "pending", createdAt: "..." },

// { id: 3, title: "Deploy app", priority: "low", status: "pending", createdAt: "..." }

// ]

// [...all 3 tasks with task 1 showing status: "completed"...]

// Error: Task with id 999 not found


// Constraints:

// • Use #tasks and #nextId private fields

// • addTask(title, priority) — creates task with auto-incremented id, status "pending", and ISO timestamp

// • completeTask(id) — sets status to "completed"; throws Error if not found

// • removeTask(id) — removes task; throws Error if not found

// • getTasks(filterStatus) — returns all tasks, or filtered by status if provided

// • get taskCount — getter returning total task count

// • static fromJSON(json) — creates a TaskManager and adds tasks from a JSON array of { title, priority } objects
class TaskManager {

  #tasks = [];
  #nextId = 1;


  addTask(title, priority) {
    const task = {
      id: this.#nextId++,
      title,
      priority,
      status: "pending",
      createdAt: new Date().toISOString()
    };

    this.#tasks.push(task);
  }


  completeTask(id) {
    const task = this.#tasks.find(t => t.id === id);

    if (!task) {
      throw new Error(`Task with id ${id} not found`);
    }

    task.status = "completed";
  }

  removeTask(id) {
    const index = this.#tasks.findIndex(t => t.id === id);

    if (index === -1) {
      throw new Error(`Task with id ${id} not found`);
    }

    this.#tasks.splice(index, 1);
  }


  getTasks(filterStatus) {
    if (!filterStatus) {
      return this.#tasks;
    }

    return this.#tasks.filter(t => t.status === filterStatus);
  }


  get taskCount() {
    return this.#tasks.length;
  }


  static fromJSON(json) {
    const data = JSON.parse(json);
    const tm = new TaskManager();

    data.forEach(item => {
      tm.addTask(item.title, item.priority);
    });

    return tm;
  }
}

const tm = TaskManager.fromJSON('[{"title":"Setup env","priority":"high"}]');

tm.addTask("Write tests", "medium");

tm.addTask("Deploy app", "low");

tm.completeTask(1);

console.log(tm.taskCount);

console.log(tm.getTasks("pending"));

console.log(tm.getTasks());
console.log("total_tasks:-",tm.taskCount)

tm.removeTask(999);