"use strict";
// ==============================
// TYPES
// ==============================
var UserRole;
(function (UserRole) {
    UserRole["ADMIN"] = "ADMIN";
    UserRole["USER"] = "USER";
    UserRole["GUEST"] = "GUEST";
})(UserRole || (UserRole = {}));
// ==============================
// FUNCTIONS
// ==============================
let idCounter = 1;
function createUser(name, email, role) {
    return {
        id: idCounter++,
        name,
        email,
        role,
        createdAt: new Date()
    };
}
function updateUser(user, updates) {
    return { ...user, ...updates };
}
function filterUsers(users, criteria) {
    return users.filter(u => (!criteria.name || u.name.includes(criteria.name)) &&
        (!criteria.email || u.email.includes(criteria.email)) &&
        (!criteria.role || u.role === criteria.role));
}
function sortUsers(users, field, order = "asc") {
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
async function fetchUsers(page, limit) {
    return new Promise(resolve => {
        setTimeout(() => {
            const users = Array.from({ length: limit }, (_, i) => createUser(`User ${i + 1}`, `user${i}@mail.com`, UserRole.USER));
            resolve(users);
        }, 300);
    });
}
// ==============================
// CLASS
// ==============================
class UserService {
    users = [];
    addUser(name, email, role) {
        const user = createUser(name, email, role);
        this.users.push(user);
        return user;
    }
    getUser(id) {
        return this.users.find(u => u.id === id);
    }
    search(query) {
        return this.users.filter(u => u.name.includes(query) || u.email.includes(query));
    }
    filter(criteria) {
        return filterUsers(this.users, criteria);
    }
    sort(field, order) {
        return sortUsers(this.users, field, order);
    }
    getAll() {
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
