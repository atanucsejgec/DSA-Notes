#include <iostream>
#include <iomanip>
using namespace std;

class SpecialMatrix {
protected:
    int n;
    int *A;
    virtual bool stored(int i, int j) = 0;   // is M[i][j] kept in A?
    virtual int index(int i, int j) = 0;     // where in A?
public:
    SpecialMatrix(int n, int size) : n(n), A(new int[size]()) {}
    virtual ~SpecialMatrix() { delete[] A; }
    SpecialMatrix(const SpecialMatrix &) = delete;
    SpecialMatrix &operator=(const SpecialMatrix &) = delete;
    virtual void Set(int i, int j, int x) { if (stored(i, j)) A[index(i, j)] = x; }
    virtual int Get(int i, int j) { return stored(i, j) ? A[index(i, j)] : 0; }
    int GetDimension() { return n; }
    void Display() {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) cout << setw(3) << Get(i, j);
            cout << endl;
        }
    }
};

class Diagonal : public SpecialMatrix {
    bool stored(int i, int j) override { return i == j; }
    int index(int i, int) override { return i - 1; }
public:
    Diagonal(int n) : SpecialMatrix(n, n) {}
};

class LowerTri : public SpecialMatrix {
    bool stored(int i, int j) override { return i >= j; }
    int index(int i, int j) override { return i * (i - 1) / 2 + j - 1; }
public:
    LowerTri(int n) : SpecialMatrix(n, n * (n + 1) / 2) {}
};

class UpperTri : public SpecialMatrix {
    bool stored(int i, int j) override { return i <= j; }
    int index(int i, int j) override { return j * (j - 1) / 2 + i - 1; }   // column-major
public:
    UpperTri(int n) : SpecialMatrix(n, n * (n + 1) / 2) {}
};

class Symmetric : public SpecialMatrix {
    bool stored(int, int) override { return true; }
    int index(int i, int j) override {
        if (i < j) swap(i, j);
        return i * (i - 1) / 2 + j - 1;
    }
public:
    Symmetric(int n) : SpecialMatrix(n, n * (n + 1) / 2) {}
};

class TriDiagonal : public SpecialMatrix {
    bool stored(int i, int j) override { return i - j >= -1 && i - j <= 1; }
    int index(int i, int j) override {
        if (i - j == 1) return i - 2;
        if (i == j) return n + i - 2;
        return 2 * n + i - 2;
    }
public:
    TriDiagonal(int n) : SpecialMatrix(n, 3 * n - 2) {}
};

class Toeplitz : public SpecialMatrix {
    bool stored(int, int) override { return true; }
    int index(int i, int j) override { return i <= j ? j - i : n + i - j - 1; }
public:
    Toeplitz(int n) : SpecialMatrix(n, 2 * n - 1) {}
};

void fill(SpecialMatrix &m, const char *name) {
    int n = m.GetDimension();
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++)
            m.Set(i, j, 10 * i + j);   // classes keep what they can
    cout << name << endl;
    m.Display();
}

int main() {
    Diagonal d(4);     fill(d, "Diagonal");
    LowerTri l(4);     fill(l, "Lower triangular");
    UpperTri u(4);     fill(u, "Upper triangular");
    TriDiagonal t(4);  fill(t, "Tri-diagonal");
    Symmetric s(3);    fill(s, "Symmetric (last Set wins for each pair)");
    Toeplitz z(3);     fill(z, "Toeplitz (last Set wins for each diagonal)");
    return 0;
}
