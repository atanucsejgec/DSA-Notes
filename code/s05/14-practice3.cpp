#include <iostream>
using namespace std;

class IntArray {
    int *A; int size = 0, cap = 1;
public:
    int copies = 0;
    IntArray() { A = new int[cap]; }
    ~IntArray() { delete[] A; }
    void push(int x) {
        if (size == cap) {                     // full: allocate double, copy, free
            int *q = new int[2 * cap];
            for (int i = 0; i < size; i++) { q[i] = A[i]; copies++; }
            delete[] A;
            A = q;
            cap *= 2;
        }
        A[size++] = x;
    }
    void print() const {
        for (int i = 0; i < size; i++) cout << A[i] << " ";
        cout << "(size " << size << ", cap " << cap << ")\n";
    }
};

int main() {
    IntArray a;
    for (int i = 1; i <= 9; i++) a.push(i);
    a.print();
    cout << "copies = " << a.copies << endl;
    return 0;
}
