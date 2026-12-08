#include <stdio.h>
#include <stdlib.h>

#define RED 1
#define BLACK 0

struct Node {
    int key, color;
    struct Node *left, *right;
};

struct Node *mk(int key, int color, struct Node *l, struct Node *r) {
    struct Node *t = malloc(sizeof *t);
    t->key = key; t->color = color; t->left = l; t->right = r;
    return t;
}

/* returns black height (NULL counts 1), or -1 if a rule is broken */
int check(struct Node *t, int lo, int hi) {
    if (t == NULL) return 1;
    if (t->key <= lo || t->key >= hi) return -1;              /* BST order */
    if (t->color == RED &&
        ((t->left && t->left->color == RED) ||
         (t->right && t->right->color == RED))) return -1;    /* red-red */
    int l = check(t->left, lo, t->key);
    int r = check(t->right, t->key, hi);
    if (l < 0 || r < 0 || l != r) return -1;                  /* black count */
    return l + (t->color == BLACK);
}

int isRedBlack(struct Node *root) {
    if (root && root->color == RED) return 0;                 /* root black */
    return check(root, -1000000, 1000000) > 0;
}

int main(void) {
    /* 20B (10R (5B, 15B), 30B (-, 40R)) : valid */
    struct Node *a = mk(20, BLACK,
                        mk(10, RED, mk(5, BLACK, NULL, NULL), mk(15, BLACK, NULL, NULL)),
                        mk(30, BLACK, NULL, mk(40, RED, NULL, NULL)));
    /* 20B (10R (5R, -), 30B) : red-red */
    struct Node *b = mk(20, BLACK, mk(10, RED, mk(5, RED, NULL, NULL), NULL),
                        mk(30, BLACK, NULL, NULL));
    /* 20B (10B, -) : black heights 3 and 2 */
    struct Node *c = mk(20, BLACK, mk(10, BLACK, NULL, NULL), NULL);
    printf("tree a: %s\n", isRedBlack(a) ? "valid" : "NOT valid");
    printf("tree b: %s\n", isRedBlack(b) ? "valid" : "NOT valid");
    printf("tree c: %s\n", isRedBlack(c) ? "valid" : "NOT valid");
    return 0;
}
