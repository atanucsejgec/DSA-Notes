#include <iostream>
using namespace std;

int main() {
    int *p;                 // p is on the stack (8 bytes)
    p = new int[5];         // 5 ints (20 bytes) in the heap
    for (int i = 0; i < 5; i++) p[i] = i * i;
    for (int i = 0; i < 5; i++) cout << p[i] << " ";
    cout << "\n";
    delete[] p;             // give the heap block back
    p = nullptr;            // avoid a dangling pointer
    cout << "freed\n";
    return 0;
}
