#include <stdio.h>

int main(void) {
    char A[] = "How are   you doing";
    int vcount = 0, ccount = 0, words = 1;

    for (int i = 0; A[i] != '\0'; i++) {
        char c = A[i];
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u' ||
            c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U')
            vcount++;
        else if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z'))
            ccount++;
    }
    for (int i = 1; A[i] != '\0'; i++)
        if (A[i] == ' ' && A[i - 1] != ' ') words++;

    printf("vowels=%d consonants=%d words=%d\n", vcount, ccount, words);
    return 0;
}
