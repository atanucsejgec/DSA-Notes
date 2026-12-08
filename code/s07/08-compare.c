#include <stdio.h>

int compare(const char *A, const char *B) {          // like strcmp
    int i;
    for (i = 0; A[i] != '\0' && B[i] != '\0'; i++)
        if (A[i] != B[i]) break;
    return A[i] - B[i];          // 0 equal, < 0 A first, > 0 B first
}

int isPalindrome(const char *A) {
    int j = 0;
    while (A[j] != '\0') j++;
    for (int i = 0, k = j - 1; i < k; i++, k--)
        if (A[i] != A[k]) return 0;
    return 1;
}

int main(void) {
    int r = compare("Painter", "Painting");
    printf("Painter vs Painting: %s\n", r == 0 ? "equal" : r < 0 ? "smaller" : "greater");
    r = compare("hello", "hello");
    printf("hello vs hello    : %s\n", r == 0 ? "equal" : r < 0 ? "smaller" : "greater");
    r = compare("Painter", "painter");
    printf("Painter vs painter: %s\n", r == 0 ? "equal" : r < 0 ? "smaller" : "greater");

    const char *w[] = {"madam", "nitin", "python"};
    for (int k = 0; k < 3; k++)
        printf("%-6s palindrome? %s\n", w[k], isPalindrome(w[k]) ? "yes" : "no");
    return 0;
}
