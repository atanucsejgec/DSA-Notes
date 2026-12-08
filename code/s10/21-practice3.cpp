#include <iostream>
using namespace std;

struct Node { int data; Node *next; };

int kthFromEnd(Node *first, int k) {
    Node *p = first, *q = first;
    for (int i = 0; i < k; i++) {
        if (!q) return -1;          // list shorter than k
        q = q->next;
    }
    while (q) { p = p->next; q = q->next; }
    return p->data;
}

int main() {
    Node *first = nullptr;
    for (int x = 60; x >= 10; x -= 10) first = new Node{x, first};   // 10 20 30 40 50 60
    cout << kthFromEnd(first, 1) << " " << kthFromEnd(first, 2) << " " << kthFromEnd(first, 6) << endl;
    return 0;
}
