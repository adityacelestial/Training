// Q18. Callback Hell & Refactor

// Topics: Callbacks, Error-First Pattern, Nested Async


// Problem Statement:

// Write three simulated async functions using the error-first callback pattern: fetchUser(userId, callback), fetchOrders(userId, callback), and fetchOrderTotal(orderId, callback). Each uses setTimeout (1 second delay). First, demonstrate callback hell by nesting all three. Then refactor by extracting named functions to flatten the nesting.


// Input:

// getUserOrderTotal(1, (err, result) => {

// if (err) return console.error("Error:", err.message);

// console.log(result);

// });


// Output:

// Fetching user 1...

// Fetching orders for alice...

// Fetching total for order ORD-101...

// { user: "alice", orderId: "ORD-101", total: 2500 }


// Constraints:

// • Each function uses setTimeout with 1-second delay

// • Use error-first callback pattern: callback(error, data)

// • fetchUser returns { id: 1, name: "alice" } (or error if userId > 5)

// • fetchOrders returns { orderId: "ORD-101" } (or error if user not found)

// • fetchOrderTotal returns { total: 2500 } (or error if orderId is invalid)

// • Show the callback hell version (nested 3 levels deep)

// • Then show the flattened version using named functions

// • Add error simulation: call with userId = 10 to demonstrate error propagatio

function fetchUser(userId, callback) {
  console.log(`Fetching user ${userId}...`);

  setTimeout(() => {
    if (userId > 5) {
      return callback(new Error("User not found"), null);
    }
    callback(null, { id: userId, name: "alice" });
  }, 1000);
}

function fetchOrders(userName, callback) {
  console.log(`Fetching orders for ${userName}...`);

  setTimeout(() => {
    if (!userName) {
      return callback(new Error("Invalid user"), null);
    }
    callback(null, { orderId: "ORD-101" });
  }, 1000);
}

function fetchOrderTotal(orderId, callback) {
  console.log(`Fetching total for order ${orderId}...`);

  setTimeout(() => {
    if (!orderId) {
      return callback(new Error("Invalid order ID"), null);
    }
    callback(null, { total: 2500 });
  }, 1000);
}

function getUserOrderTotal(userId, callback) {
  fetchUser(userId, (err, user) => {
    if (err) return callback(err);

    fetchOrders(user.name, (err, order) => {
      if (err) return callback(err);

      fetchOrderTotal(order.orderId, (err, total) => {
        if (err) return callback(err);

        callback(null, {
          user: user.name,
          orderId: order.orderId,
          total: total.total
        });
      });
    });
  });
}

function getUserOrderTotalRefactored(userId, callback) {

  function handleUser(err, user) {
    if (err) return callback(err);
    fetchOrders(user.name, handleOrders.bind(null, user));
  }

  function handleOrders(user, err, order) {
    if (err) return callback(err);
    fetchOrderTotal(order.orderId, handleTotal.bind(null, user, order));
  }

  function handleTotal(user, order, err, total) {
    if (err) return callback(err);

    callback(null, {
      user: user.name,
      orderId: order.orderId,
      total: total.total
    });
  }

  fetchUser(userId, handleUser);
}

