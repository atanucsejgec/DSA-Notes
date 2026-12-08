#include <iostream>
using namespace std;

class LTMatrix {
private:
    int n;
    int *A;
public:
    LTMatrix(int n) { this->n = n; A = new int[n * (n + 1) / 2]; }
    ~LTMatrix() { delete[] A; }
    int rowIndex(int i, int j) { return i * (i - 1) / 2 + j - 1; }
    int colIndex(int i, int j) { return n * (j - 1) - (j - 2) * (j - 1) / 2 + (i - j); }
    void setRowMajor(int i, int j, int x) { if (i >= j) A[rowIndex(i, j)] = x; }
    void setColMajor(int i, int j, int x) { if (i >= j) A[colIndex(i, j)] = x; }
    int getRowMajor(int i, int j) { return i >= j ? A[rowIndex(i, j)] : 0; }
    int getColMajor(int i, int j) { return i >= j ? A[colIndex(i, j)] : 0; }
    void Display(bool row = true);
    void Raw();
};

void LTMatrix::Display(bool row) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++)
            cout << (row ? getRowMajor(i, j) : getColMajor(i, j)) << " ";
        cout << endl;
    }
}

void LTMatrix::Raw() {
    for (int k = 0; k < n * (n + 1) / 2; k++)
        cout << A[k] << " ";
    cout << endl;
}

int main() {
    int n = 4, v = 1;
    LTMatrix rm(n), cm(n);
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= i; j++) {
            rm.setRowMajor(i, j, v);
            cm.setColMajor(i, j, v);
            v++;
        }
    cout << "Row-major array:    "; rm.Raw();
    cout << "Column-major array: "; cm.Raw();
    cout << "Matrix (from column-major):" << endl;
    cm.Display(false);
    return 0;
}
