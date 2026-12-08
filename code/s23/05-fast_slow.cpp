#include <iostream>
using namespace std;

struct Node { int data; Node *next; };

bool hasLoop(Node *head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}

int main() {
    Node n[5];
    for (int i = 0; i < 5; i++) n[i] = {i + 1, i < 4 ? &n[i + 1] : nullptr};
    Node *slow = &n[0], *fast = &n[0];
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    cout << "middle = " << slow->data << ", loop? " << hasLoop(&n[0]) << "\n";
    n[4].next = &n[1];                            // make a loop 5 -> 2
    cout << "after linking 5->2, loop? " << hasLoop(&n[0]) << "\n";
}
