#include <stdio.h>
#define SIZE 10

int hash(int key) { return key % SIZE; }

int probe(int H[], int key) {               // first free cell after home
    int index = hash(key), i = 0;
    while (H[(index + i) % SIZE] != 0)
        i++;
    return (index + i) % SIZE;
}

void Insert(int H[], int key) {
    int index = hash(key);
    if (H[index] != 0)                      // collision
        index = probe(H, key);
    H[index] = key;
}

int Search(int H[], int key) {
    int index = hash(key), i = 0;
    while (H[(index + i) % SIZE] != key) {
        i++;
        if (H[(index + i) % SIZE] == 0 || i == SIZE)   // empty cell: not here
            return -1;
    }
    return (index + i) % SIZE;
}

int main(void) {
    int HT[SIZE] = {0};
    int A[] = {26, 30, 45, 23, 25, 43, 74, 19, 29};
    for (int i = 0; i < 9; i++) Insert(HT, A[i]);

    printf("HT:");
    for (int i = 0; i < SIZE; i++) printf(" %d", HT[i]);
    printf("\n");
    printf("74 found at %d\n", Search(HT, 74));
    printf("40 found at %d\n", Search(HT, 40));
    return 0;
}
