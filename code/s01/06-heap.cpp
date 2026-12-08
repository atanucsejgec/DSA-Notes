#include <iostream>
using namespace std;

int main() {
    int *p = new int[5];          // C++ way
    for (int i = 0; i < 5; i++) p[i] = (i + 1) * 10;
    for (int i = 0; i < 5; i++) cout << p[i] << " ";
    cout << "\n";
    delete[] p;                   // [] because it was an array
    return 0;
}
