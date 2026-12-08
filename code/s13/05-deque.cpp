#include <iostream>
using namespace std;

class Deque {
    int size, front, rear;   // front = cell before first, rear = last (circular, one cell empty)
    int *Q;
public:
    Deque(int n) : size(n), front(0), rear(0) { Q = new int[n]; }
    ~Deque() { delete[] Q; }
    bool isEmpty() const { return front == rear; }
    bool isFull() const { return (rear + 1) % size == front; }

    void pushRear(int x) {
        if (isFull()) { cout << "Full" << endl; return; }
        rear = (rear + 1) % size;
        Q[rear] = x;
    }
    void pushFront(int x) {
        if (isFull()) { cout << "Full" << endl; return; }
        Q[front] = x;                       // the empty cell becomes the first element
        front = (front - 1 + size) % size;  // move back, wrapping to size-1
    }
    int popFront() {
        if (isEmpty()) return -1;
        front = (front + 1) % size;
        return Q[front];
    }
    int popRear() {
        if (isEmpty()) return -1;
        int x = Q[rear];
        rear = (rear - 1 + size) % size;
        return x;
    }
    void display() const {
        for (int i = (front + 1) % size; i != (rear + 1) % size; i = (i + 1) % size)
            cout << Q[i] << " ";
        cout << endl;
    }
};

int main() {
    Deque d(6);
    d.pushRear(3); d.pushRear(4);
    d.pushFront(2); d.pushFront(1);
    d.display();
    int f = d.popFront();
    int r = d.popRear();
    cout << "popFront " << f << ", popRear " << r << endl;
    d.display();
    return 0;
}
