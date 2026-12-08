#include <stdio.h>

int isAnagram(const char *A, const char *B) {
    int H[26] = {0}, i;
    for (i = 0; A[i] != '\0'; i++) H[A[i] - 97]++;
    for (i = 0; B[i] != '\0'; i++) {
        H[B[i] - 97]--;
        if (H[B[i] - 97] < 0) return 0;
    }
    for (int k = 0; k < 26; k++)        // also catches B shorter than A
        if (H[k] != 0) return 0;
    return 1;
}

int main(void) {
    printf("decimal / medical : %s\n", isAnagram("decimal", "medical") ? "anagram" : "not anagram");
    printf("verbose / observe : %s\n", isAnagram("verbose", "observe") ? "anagram" : "not anagram");
    printf("listen  / tinsel  : %s\n", isAnagram("listen", "tinsel") ? "anagram" : "not anagram");
    printf("abcd    / abcc    : %s\n", isAnagram("abcd", "abcc") ? "anagram" : "not anagram");
    return 0;
}
