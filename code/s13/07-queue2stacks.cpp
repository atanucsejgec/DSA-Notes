#include <iostream>
#include <stack>
using namespace std;

class Queue {
    stack<int> s1, s2;
public:
    void enqueue(int x) { s1.push(x); }
    int dequeue() {
        if (s2.empty()) {
            if (s1.empty()) { cout << "Queue is empty" << endl; return -1; }
            while (!s1.empty()) { s2.push(s1.top()); s1.pop(); }
        }
        int x = s2.top();
        s2.pop();
        return x;
    }
};

int main() {
    Queue q;
    q.enqueue(6); q.enqueue(3); q.enqueue(9); q.enqueue(5);
    cout << q.dequeue() << endl;         // moves 6 3 9 5 to S2, pops 6
    q.enqueue(4); q.enqueue(2);             // go on S1
    for (int i = 0; i < 3; i++)
        cout << q.dequeue() << endl;     // 3 9 5 straight from S2
    cout << q.dequeue() << endl;         // S2 empty: move 2 4, pop 4
    cout << q.dequeue() << endl;
    q.dequeue();
    return 0;
}
