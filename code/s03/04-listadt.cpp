#include <iostream>
using namespace std;

class List {                 // the ADT: users see only the public operations
private:
    int *A;                  // representation: array in the heap
    int size;                // capacity
    int length;              // number of elements
public:
    List(int sz) { size = sz; length = 0; A = new int[size]; }
    ~List() { delete[] A; }
    void add(int x) { if (length < size) A[length++] = x; }
    int get(int index) { return (index >= 0 && index < length) ? A[index] : -1; }
    int search(int key) {
        for (int i = 0; i < length; i++) if (A[i] == key) return i;
        return -1;
    }
    void display() { for (int i = 0; i < length; i++) cout << A[i] << " "; cout << "\n"; }
};

int main() {
    List l(10);
    int vals[] = {8, 3, 9, 4, 6, 10, 12};
    for (int v : vals) l.add(v);
    l.display();
    cout << "get(2) = " << l.get(2) << ", search(6) at index " << l.search(6) << "\n";
    return 0;
}
