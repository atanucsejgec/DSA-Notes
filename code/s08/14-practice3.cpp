#include <iostream>
using namespace std;

class UTMatrix {
    int n;
    int *A;
    int rowIndex(int i, int j) { return n * (i - 1) - (i - 2) * (i - 1) / 2 + (j - i); }
    int colIndex(int i, int j) { return j * (j - 1) / 2 + (i - 1); }
public:
    UTMatrix(int n) : n(n), A(new int[n * (n + 1) / 2]) {}
    ~UTMatrix() { delete[] A; }
    UTMatrix(const UTMatrix &) = delete;
    void setRowMajor(int i, int j, int x) { if (i <= j) A[rowIndex(i, j)] = x; }
    void setColMajor(int i, int j, int x) { if (i <= j) A[colIndex(i, j)] = x; }
    int getRowMajor(int i, int j) { return i <= j ? A[rowIndex(i, j)] : 0; }
    int getColMajor(int i, int j) { return i <= j ? A[colIndex(i, j)] : 0; }
    void Display(bool row = true) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++)
                cout << (row ? getRowMajor(i, j) : getColMajor(i, j)) << " ";
            cout << endl;
        }
    }
    void Raw() {
        for (int k = 0; k < n * (n + 1) / 2; k++) cout << A[k] << " ";
        cout << endl;
    }
};

int main() {
    UTMatrix r(4), c(4);
    int v = 1;
    for (int i = 1; i <= 4; i++)
        for (int j = i; j <= 4; j++) {
            r.setRowMajor(i, j, v);
            c.setColMajor(i, j, v);
            v++;
        }
    cout << "Row-major:    "; r.Raw();
    cout << "Column-major: "; c.Raw();
    c.Display(false);
    return 0;
}
