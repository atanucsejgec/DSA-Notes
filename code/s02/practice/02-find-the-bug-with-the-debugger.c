/*
 * 2. Find the bug with the debugger  (Section 02: VS Code setup for C & C++)
 *
 * This should print the largest element (9) but prints something else. Put a breakpoint inside the
 * loop, watch
 * i, max and A[i], and find why. Then fix it.
 * #include <stdio.h>
 * int main(void) {
 * int A[6] = {4, 9, 2, 7, 1, 3};
 * int max = 0;
 * for (int i = 1; i < 6; i++)
 * if (A[i] < max) max = A[i];
 * printf("max = %d\n", max);
 * return 0;
 * }
 * max = 0
 *
 * Try it yourself first. The solution is on the page under "Show solution".
 */
#include <stdio.h>
#include <stdlib.h>

int main() {
    // your code here
    return 0;
}
