// 1.6 Closures
// We studied closures and how an inner function can remember variables from its outer function even after the outer function has finished executing.
function counter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const increment = counter();

increment(); // 1
increment(); // 2
increment(); // 3


// Even after counter() finishes, the returned function retains access to count.

// Where closures are useful:
// - Data privacy.
// - Maintaining state.
// - Event handlers.
// - Function factories.
// - Debouncing and throttling.