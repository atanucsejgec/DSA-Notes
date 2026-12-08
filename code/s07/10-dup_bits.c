#include <stdio.h>

int main(void) {
    char A[] = "finding";
    int H = 0;                         // 32 bits, we use 26
    for (int i = 0; A[i] != '\0'; i++) {
        int x = 1 << (A[i] - 97);      // bit for this letter
        if ((x & H) > 0)               // masking: already seen?
            printf("%c is duplicate\n", A[i]);
        else
            H = x | H;                 // merging: mark as seen
    }
    return 0;
}
