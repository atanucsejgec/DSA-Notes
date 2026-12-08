#include <stdio.h>

int modHash(int x, int size) { return x % size; }

int midSquare(int x) {                       // middle digit of x*x (3-digit squares)
    int sq = x * x;
    return (sq / 10) % 10;
}

int fold(long x) {                           // 2-digit parts from the right
    int sum = 0;
    while (x > 0) { sum += x % 100; x /= 100; }
    return sum;
}

int strHash(const char *s, int size) {       // sum of ASCII codes
    int sum = 0;
    while (*s) sum += *s++;
    return sum % size;
}

int main(void) {
    printf("mod: 123 %% 11 = %d\n", modHash(123, 11));
    printf("mid-square: 11 -> %d, 13 -> %d\n", midSquare(11), midSquare(13));
    printf("folding: 123347 -> %d\n", fold(123347));
    printf("string \"abc\" %% 10 = %d\n", strHash("abc", 10));
    return 0;
}
