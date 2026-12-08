#include <stdio.h>
#define SIZE 10

int hash(int key) { return key % SIZE; }

int Insert(int H[], int key) {              // returns index, -1 if no place
    int index = hash(key);
    for (int i = 0; i < SIZE; i++) {
        int j = (index + i * i) % SIZE;
        if (H[j] == 0) { H[j] = key; return j; }
    }
    return -1;
}

int Search(int H[], int key) {
    int index = hash(key);
    for (int i = 0; i < SIZE; i++) {
        int j = (index + i * i) % SIZE;
        if (H[j] == key) return j;
        if (H[j] == 0) return -1;
    }
    return -1;
}

int main(void) {
    int HT[SIZE] = {0};
    int A[] = {23, 43, 13, 27};
    for (int i = 0; i < 4; i++)
        printf("insert %d -> cell %d\n", A[i], Insert(HT, A[i]));
    printf("search 13 -> %d\n", Search(HT, 13));
    printf("search 33 -> %d\n", Search(HT, 33));
    return 0;
}
