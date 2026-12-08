#include <stdio.h>

/* Method 1: three priorities, one array-queue per level */
#define LEVELS 3
#define CAP 10
char Q[LEVELS][CAP];
int front[LEVELS] = {-1, -1, -1}, rear[LEVELS] = {-1, -1, -1};

void insert(char x, int priority) {          // priority 1 = highest
    int k = priority - 1;
    if (rear[k] == CAP - 1) { printf("Q%d full\n", priority); return; }
    Q[k][++rear[k]] = x;
}

char delete(void) {
    for (int k = 0; k < LEVELS; k++)
        if (front[k] != rear[k])
            return Q[k][++front[k]];
    return '-';                               // all empty
}

int main(void) {
    insert('A', 1); insert('B', 2); insert('C', 3);
    insert('D', 1); insert('E', 2); insert('G', 2);
    for (int i = 0; i < 7; i++)
        printf("%c ", delete());
    printf("\n");
    return 0;
}
