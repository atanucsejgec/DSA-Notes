#include <iostream>
using namespace std;

class Queue {
    int size, front, rear;
    int *Q;
public:
    Queue(int size = 10) : size(size), front(-1), rear(-1) { Q = new int[size]; }
    ~Queue() { delete[] Q; }
    bool isEmpty() const { return front == rear; }
    bool isFull() const { return rear == size - 1; }
    void enqueue(int x);
    int dequeue();
    void display() const;
};

void Queue::enqueue(int x) {
    if (isFull()) cout << "Queue Overflow" << endl;
    else Q[++rear] = x;
}

int Queue::dequeue() {
    if (isEmpty()) { cout << "Queue Underflow" << endl; return -1; }
    return Q[++front];
}

void Queue::display() const {
    for (int i = front + 1; i <= rear; i++) cout << Q[i] << (i < rear ? " <- " : "");
    cout << endl;
}

int main() {
    Queue q(5);
    int A[] = {1, 3, 5, 7, 9};
    for (int x : A) q.enqueue(x);
    q.display();
    q.enqueue(11);
    cout << q.dequeue() << " " << q.dequeue() << endl;
    q.display();
    return 0;
}
