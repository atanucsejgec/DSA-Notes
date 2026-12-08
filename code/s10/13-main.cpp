#include <iostream>
using namespace std;

class Node {
public:
    int data;
    Node *next;
};

class LinkedList {
    Node *first;
public:
    LinkedList() { first = nullptr; }
    LinkedList(int A[], int n);
    ~LinkedList();
    void Display();
    void Insert(int index, int x);
    int Delete(int index);
    int Length();
};

LinkedList::LinkedList(int A[], int n) {
    Node *last, *t;
    first = new Node;
    first->data = A[0];
    first->next = nullptr;
    last = first;
    for (int i = 1; i < n; i++) {
        t = new Node;
        t->data = A[i];
        t->next = nullptr;
        last->next = t;
        last = t;
    }
}

LinkedList::~LinkedList() {
    Node *p = first;
    while (first) {
        first = first->next;
        delete p;
        p = first;
    }
}

void LinkedList::Display() {
    for (Node *p = first; p; p = p->next) cout << p->data << " ";
    cout << endl;
}

int LinkedList::Length() {
    int len = 0;
    for (Node *p = first; p; p = p->next) len++;
    return len;
}

void LinkedList::Insert(int index, int x) {
    if (index < 0 || index > Length()) return;
    Node *t = new Node, *p = first;
    t->data = x;
    t->next = nullptr;
    if (index == 0) {
        t->next = first;
        first = t;
    } else {
        for (int i = 0; i < index - 1; i++) p = p->next;
        t->next = p->next;
        p->next = t;
    }
}

int LinkedList::Delete(int index) {
    Node *p, *q = nullptr;
    int x = -1;
    if (index < 1 || index > Length()) return -1;
    if (index == 1) {
        p = first;
        first = first->next;
        x = p->data;
        delete p;
    } else {
        p = first;
        for (int i = 0; i < index - 1; i++) { q = p; p = p->next; }
        q->next = p->next;
        x = p->data;
        delete p;
    }
    return x;
}

int main() {
    int A[] = {1, 2, 3, 4, 5};
    LinkedList l(A, 5);
    l.Insert(3, 10);
    l.Display();
    cout << "deleted " << l.Delete(1) << ", length " << l.Length() << endl;
    l.Display();
    return 0;
}
