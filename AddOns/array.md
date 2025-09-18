### Packed Array vs. Holey Array (JavaScript Engine Internals)

#### Packed Array

A packed array is an array in which all elements are stored contiguously in memory. This is the most efficient array type for JavaScript engines. The engine can further classify packed arrays based on the type of data they contain for better performance.

**Subtypes:**

-   **Packed SMI Array:** An array where all elements are **Small Integers (SMI)**. SMIs are integers that can be represented directly within a machine's pointer size, avoiding the need for a separate memory allocation. This is the fastest and most memory-efficient array type.
    -   **Example:** `let arr = [1, 2, 3, 4];`
        -   All elements are small integers, so the engine can store them contiguously and compactly.
        -   This is the ideal state for array performance.

-   **Packed Double Array:** An array where all elements are **floating-point numbers** (doubles). When a number in an array can't be an SMI (e.g., it's a floating-point number or a large integer), the engine promotes the array to a double array. This is also a fast type but slightly less efficient than a SMI array.
    -   **Example:** `let arr = [1.5, 2.0, 3.5, 4.0];`
        -   The presence of floating-point numbers causes the engine to store the array as a double array.
    -   **Example with SMI promotion:**
        ```javascript
        let arr = [1, 2, 3]; // Initially a Packed SMI Array
        arr.push(4.5); // The array is "promoted" to a Packed Double Array
        ```

-   **Packed Element Array:** A generic packed array for elements that are neither SMIs nor doubles. This includes objects, strings, Booleans, etc. This is the least performant of the packed array types because the engine has to store pointers to the actual objects in memory, requiring an extra lookup.
    -   **Example:** `let arr = ["hello", "world", true];`
        -   The array holds strings and a boolean, so it's a generic packed array.

#### Holey Array

A holey array is an array with gaps or "holes" in its indices. These holes are not represented by `undefined` but are true empty slots. Holey arrays are generally slower than packed arrays because they require additional checks to handle missing elements.

**Subtypes:**

-   **Holey SMI Array:** A holey array where the non-hole elements are all SMIs. This state occurs when you create a sparse array and only add SMIs.
    -   **Example:** `let arr = new Array(5); arr[0] = 1; arr[4] = 5;`
        -   The array has holes at indices 1, 2, and 3, but the elements at 0 and 4 are SMIs.

-   **Holey Double Array:** A holey array where the non-hole elements are floating-point numbers.
    -   **Example:** `let arr = new Array(5); arr[0] = 1.5; arr[4] = 5.0;`
        -   The array has holes and the non-hole elements are doubles.

-   **Holey Element Array:** A generic holey array containing a mix of different element types or just non-SMI/double elements. This is the slowest array type.
    -   **Example:**
        ```javascript
        let arr = new Array(5);
        arr[0] = {a: 1};
        arr[4] = "end";
        ```
        -   The array has holes and the non-hole elements are objects and strings.

---

### Comparison Table

| Feature | Packed SMI Array | Packed Double Array | Packed Element Array | Holey Arrays (all types) |
|---|---|---|---|---|
| **Memory Layout** | Contiguous, highly optimized | Contiguous, slightly less optimized | Contiguous (pointers to objects) | Non-contiguous (gaps) |
| **Element Type** | Small Integers only | Floating-point numbers only | Any type (objects, strings, etc.) | Varies, but with holes |
| **Performance** | **Best** | Very Good | Good | **Worst** |
| **Example** | `[1, 2, 3]` | `[1.5, 2.0, 3.5]` | `[{a:1}, "b"]` | `[1, , 3]` or `new Array(5)` |
| **Degradation** | Promotes to Double/Element | Promotes to Element | N/A | Can cause de-optimizations |
  