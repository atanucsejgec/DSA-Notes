#include <stdio.h>
#define SIZE 10
#define R 7                                  // prime smaller than SIZE

int h1(int key) { return key % SIZE; }
int h2(int key) { return R - (key % R); }   // never 0

int Insert(int H[], int key) {
    for (int i = 0; i < SIZE; i++) {
        int j = (h1(key) + i * h2(key)) % SIZE;
        if (H[j] == 0) { H[j] = key; return j; }
    }
    return -1;                               // no free cell found
}

int Search(int H[], int key) {
    for (int i = 0; i < SIZE; i++) {
        int j = (h1(key) + i * h2(key)) % SIZE;
        if (H[j] == key) return j;
        if (H[j] == 0) return -1;
    }
    return -1;
}

int main(void) {
    int HT[SIZE] = {0};
    int A[] = {5, 25, 15, 35, 95};
    for (int i = 0; i < 5; i++)
        printf("insert %d -> cell %d\n", A[i], Insert(HT, A[i]));
    printf("HT:");
    for (int i = 0; i < SIZE; i++) printf(" %d", HT[i]);
    printf("\nsearch 95 -> %d\n", Search(HT, 95));
    return 0;
}
