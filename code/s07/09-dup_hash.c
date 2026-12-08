#include <stdio.h>

int main(void) {
    char A[] = "finding";
    int H[26] = {0};
    for (int i = 0; A[i] != '\0'; i++)
        H[A[i] - 97]++;
    for (int i = 0; i < 26; i++)
        if (H[i] > 1)
            printf("%c appears %d times\n", i + 97, H[i]);
    return 0;
}
