struct Node {
    int col;
    int val;
    struct Node *next;
};
struct Node *A[5];      // or: struct Node **A = malloc(m * sizeof(struct Node *));
