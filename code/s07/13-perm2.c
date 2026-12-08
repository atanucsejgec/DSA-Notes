#include <stdio.h>

void swap(char *a, char *b) { char t = *a; *a = *b; *b = t; }

void perm(char S[], int l, int h) {
    if (l == h) {
        printf("%s\n", S);
        return;
    }
    for (int i = l; i <= h; i++) {
        swap(&S[l], &S[i]);
        perm(S, l + 1, h);
        swap(&S[l], &S[i]);       // swap back (backtrack)
    }
}

int main(void) {
    char S[] = "ABC";
    perm(S, 0, 2);
    return 0;
}
