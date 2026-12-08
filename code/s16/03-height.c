#include <stdio.h>

/* minimum nodes in an AVL tree of height h (leaf = height 1) */
int minNodes(int h) {
    if (h <= 0) return 0;
    if (h == 1) return 1;
    return minNodes(h - 1) + minNodes(h - 2) + 1;
}

/* maximum height an AVL tree with n nodes can have */
int maxHeight(int n) {
    int h = 0;
    while (minNodes(h + 1) <= n) h++;
    return h;
}

/* minimum height: smallest h with 2^h - 1 >= n */
int minHeight(int n) {
    int h = 0;
    while ((1 << h) - 1 < n) h++;
    return h;
}

int main(void) {
    printf("h  min  max\n");
    for (int h = 1; h <= 8; h++)
        printf("%-2d %-4d %d\n", h, minNodes(h), (1 << h) - 1);
    int ns[] = {7, 12, 100, 1000};
    for (int i = 0; i < 4; i++)
        printf("n=%-4d height from %d to %d\n", ns[i], minHeight(ns[i]), maxHeight(ns[i]));
    return 0;
}
