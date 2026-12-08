#include <stdio.h>

int main(void) {
    char A[] = "python";
    char B[10];
    int i, j;

    for (i = 0; A[i] != '\0'; i++) { }       // i = length
    i = i - 1;                               // last character
    for (j = 0; i >= 0; i--, j++) B[j] = A[i];
    B[j] = '\0';
    printf("Method 1: %s\n", B);

    for (j = 0; A[j] != '\0'; j++) { }
    j = j - 1;
    for (i = 0; i < j; i++, j--) { char t = A[i]; A[i] = A[j]; A[j] = t; }
    printf("Method 2: %s\n", A);
    return 0;
}
