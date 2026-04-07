enum UserRole {
  ADMIN = "ADMIN",
  USER = "USER",
  GUEST = "GUEST"
}

interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
}

interface FilterCriteria {
  name?: string;
  email?: string;
  role?: UserRole;
}

type SortableField = keyof User;
type SortOrder = "asc" | "desc";


let idCounter = 1;

function createUser(name: string, email: string, role: UserRole): User {
  return {
    id: idCounter++,
    name,
    email,
    role,
    createdAt: new Date()
  };
}

function updateUser(user: User, updates: Partial<User>): User {
  return { ...user, ...updates };
}

function filterUsers(users: User[], criteria: FilterCriteria): User[] {
  return users.filter(u =>
    (!criteria.name || u.name.includes(criteria.name)) &&
    (!criteria.email || u.email.includes(criteria.email)) &&
    (!criteria.role || u.role === criteria.role)
  );
}

function sortUsers(
  users: User[],
  field: SortableField,
  order: SortOrder = "asc"
): User[] {
  return [...users].sort((a, b) => {
    const A = a[field];
    const B = b[field];

    if (A instanceof Date && B instanceof Date) {
      return order === "asc" ? A.getTime() - B.getTime() : B.getTime() - A.getTime();
    }

    if (typeof A === "string" && typeof B === "string") {
      return order === "asc" ? A.localeCompare(B) : B.localeCompare(A);
    }

    if (typeof A === "number" && typeof B === "number") {
      return order === "asc" ? A - B : B - A;
    }

    return 0;
  });
}

async function fetchUsers(page: number, limit: number): Promise<User[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      const users = Array.from({ length: limit }, (_, i) =>
        createUser(`User ${i + 1}`, `user${i}@mail.com`, UserRole.USER)
      );
      resolve(users);
    }, 300);
  });
}



class UserService {
  private users: User[] = [];

  addUser(name: string, email: string, role: UserRole): User {
    const user = createUser(name, email, role);
    this.users.push(user);
    return user;
  }

  getUser(id: number): User | undefined {
    return this.users.find(u => u.id === id);
  }

  search(query: string): User[] {
    return this.users.filter(u =>
      u.name.includes(query) || u.email.includes(query)
    );
  }

  filter(criteria: FilterCriteria): User[] {
    return filterUsers(this.users, criteria);
  }

  sort(field: SortableField, order: SortOrder): User[] {
    return sortUsers(this.users, field, order);
  }

  getAll(): User[] {
    return this.users;
  }
}


const service = new UserService();

service.addUser("Alice", "alice@mail.com", UserRole.ADMIN);
service.addUser("Bob", "bob@mail.com", UserRole.USER);

console.log(service.getAll());
console.log(service.search("Alice"));
console.log(service.sort("name", "asc"));




// original code

// // ==============================
// // CONSTANTS
// // ==============================

// const UserRole = {
//   ADMIN: "ADMIN",
//   USER: "USER",
//   GUEST: "GUEST"
// };

// let idCounter = 1;

// // ==============================
// // FUNCTIONS
// // ==============================

// function createUser(name, email, role) {
//   return {
//     id: idCounter++,
//     name,
//     email,
//     role,
//     createdAt: new Date()
//   };
// }

// function updateUser(user, updates) {
//   return { ...user, ...updates };
// }

// function filterUsers(users, criteria) {
//   return users.filter(u =>
//     (!criteria.name || u.name.includes(criteria.name)) &&
//     (!criteria.email || u.email.includes(criteria.email)) &&
//     (!criteria.role || u.role === criteria.role)
//   );
// }

// function sortUsers(users, field, order = "asc") {
//   return [...users].sort((a, b) => {
//     const A = a[field];
//     const B = b[field];

//     if (A instanceof Date && B instanceof Date) {
//       return order === "asc" ? A - B : B - A;
//     }

//     if (typeof A === "string" && typeof B === "string") {
//       return order === "asc"
//         ? A.localeCompare(B)
//         : B.localeCompare(A);
//     }

//     if (typeof A === "number" && typeof B === "number") {
//       return order === "asc" ? A - B : B - A;
//     }

//     return 0;
//   });
// }

// async function fetchUsers(page, limit) {
//   return new Promise(resolve => {
//     setTimeout(() => {
//       const users = Array.from({ length: limit }, (_, i) =>
//         createUser(`User ${i + 1}`, `user${i}@mail.com`, UserRole.USER)
//       );
//       resolve(users);
//     }, 300);
//   });
// }

// // ==============================
// // CLASS
// // ==============================

// class UserService {
//   constructor() {
//     this.users = [];
//   }

//   addUser(name, email, role) {
//     const user = createUser(name, email, role);
//     this.users.push(user);
//     return user;
//   }

//   getUser(id) {
//     return this.users.find(u => u.id === id);
//   }

//   search(query) {
//     return this.users.filter(u =>
//       u.name.includes(query) || u.email.includes(query)
//     );
//   }

//   filter(criteria) {
//     return filterUsers(this.users, criteria);
//   }

//   sort(field, order) {
//     return sortUsers(this.users, field, order);
//   }

//   getAll() {
//     return this.users;
//   }
// }

// // ==============================
// // USAGE
// // ==============================

// const service = new UserService();

// service.addUser("Alice", "alice@mail.com", UserRole.ADMIN);
// service.addUser("Bob", "bob@mail.com", UserRole.USER);

// console.log(service.getAll());
// console.log(service.search("Alice"));
// console.log(service.sort("name", "asc"));







