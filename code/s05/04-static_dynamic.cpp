#include <iostream>
using namespace std;

int main() {
    int n = 5;                    // size known only at run time
    int *p = new int[n];
    for (int i = 0; i < n; i++) p[i] = 2 * i + 3;
    for (int i = 0; i < n; i++) cout << p[i] << " ";
    cout << endl;
    delete[] p;                   // [] because it is an array
    return 0;
}
