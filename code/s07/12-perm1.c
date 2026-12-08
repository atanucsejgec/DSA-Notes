#include <stdio.h>

void perm(const char S[], int k) {
    static int A[10] = {0};      // used flags (static: shared by all calls)
    static char Res[10];
    if (S[k] == '\0') {
        Res[k] = '\0';
        printf("%s\n", Res);
    } else {
        for (int i = 0; S[i] != '\0'; i++) {
            if (A[i] == 0) {
                Res[k] = S[i];
                A[i] = 1;
                perm(S, k + 1);
                A[i] = 0;          // backtrack
            }
        }
    }
}

int main(void) {
    perm("ABC", 0);
    return 0;
}
