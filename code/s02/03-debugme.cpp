#include <iostream>
using namespace std;

int sum(int A[], int n) {
    int s = 0;
    for (int i = 0; i < n; i++)
        s += A[i];            // watch i, s, A[i]
    return s;
}

int main() {
    int A[5] = {3, 1, 4, 1, 5};
    int total = sum(A, 5);    // F11 here to step into sum
    cout << "total = " << total << "\n";
    return 0;
}
