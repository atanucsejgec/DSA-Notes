#include <iostream>
using namespace std;

int main() {
    int m = 3, n = 4;
    int **C = new int*[m];
    for (int i = 0; i < m; i++) C[i] = new int[n];

    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++) C[i][j] = i * n + j;

    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) cout << C[i][j] << "\t";
        cout << "\n";
    }

    for (int i = 0; i < m; i++) delete[] C[i];
    delete[] C;
    return 0;
}
