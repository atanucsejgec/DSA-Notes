#include <iostream>
using namespace std;

class Node {
public:
    int data;
    Node *next;
};

class Stack {
    Node *top;
public:
    Stack() { top = nullptr; }
    ~Stack() { while (top) pop(); }
    void push(int x);
    int pop();
    int peek(int pos) const;
    bool isEmpty() const { return top == nullptr; }
    int stackTop() const { return top ? top->data : -1; }
    void display() const;
};

void Stack::push(int x) {
    Node *t = new Node;
    t->data = x;
    t->next = top;
    top = t;
}

int Stack::pop() {
    if (top == nullptr) {
        cout << "Stack Underflow" << endl;
        return -1;
    }
    Node *p = top;
    int x = p->data;
    top = top->next;
    delete p;
    return x;
}

int Stack::peek(int pos) const {
    Node *p = top;
    for (int i = 0; p && i < pos - 1; i++) p = p->next;
    return p ? p->data : -1;
}

void Stack::display() const {
    for (Node *p = top; p; p = p->next) cout << p->data << " ";
    cout << endl;
}

int main() {
    Stack stk;
    int A[] = {1, 3, 5, 7, 9};
    for (int x : A) stk.push(x);
    stk.display();
    cout << "Top: " << stk.stackTop() << ", peek(2): " << stk.peek(2) << endl;
    cout << "Popped: " << stk.pop() << " " << stk.pop() << endl;
    stk.display();
    return 0;
}
