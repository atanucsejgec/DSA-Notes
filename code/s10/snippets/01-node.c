struct Node {
    int data;           // 2 or 4 bytes
    struct Node *next;  // address of the next node (8 bytes on 64-bit)
};
