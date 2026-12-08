#include <stdio.h>

int main(void) {
    char A[] = "WELCOME";
    for (int i = 0; A[i] != '\0'; i++) A[i] = A[i] + 32;      // all upper → lower
    printf("%s\n", A);

    char B[] = "wELcOmE 2 dsa";
    for (int i = 0; B[i] != '\0'; i++) {
        if (B[i] >= 'A' && B[i] <= 'Z') B[i] += 32;
        else if (B[i] >= 'a' && B[i] <= 'z') B[i] -= 32;
    }
    printf("%s\n", B);
    return 0;
}
