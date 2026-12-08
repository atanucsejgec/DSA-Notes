#include <iostream>
using namespace std;

class Element {
public:
    int i, j, x;
};

class Sparse {
private:
    int m, n, num;
    Element *ele;
public:
    Sparse(int m, int n, int num) {
        this->m = m; this->n = n; this->num = num;
        ele = new Element[num];
    }
    Sparse(const Sparse &s) : m(s.m), n(s.n), num(s.num) {   // deep copy
        ele = new Element[num];
        for (int k = 0; k < num; k++) ele[k] = s.ele[k];
    }
    Sparse &operator=(const Sparse &) = delete;
    ~Sparse() { delete[] ele; }

    Sparse operator+(Sparse &s);
    friend istream &operator>>(istream &is, Sparse &s);
    friend ostream &operator<<(ostream &os, Sparse &s);
};

istream &operator>>(istream &is, Sparse &s) {
    cout << "Enter " << s.num << " non-zero elements (row col value):\n";
    for (int k = 0; k < s.num; k++)
        is >> s.ele[k].i >> s.ele[k].j >> s.ele[k].x;
    return is;
}

ostream &operator<<(ostream &os, Sparse &s) {
    int k = 0;
    for (int i = 1; i <= s.m; i++) {
        for (int j = 1; j <= s.n; j++) {
            if (k < s.num && s.ele[k].i == i && s.ele[k].j == j)
                os << s.ele[k++].x << " ";
            else
                os << "0 ";
        }
        os << "\n";
    }
    return os;
}

Sparse Sparse::operator+(Sparse &s) {
    if (m != s.m || n != s.n)
        return Sparse(0, 0, 0);               // empty result = cannot add
    Sparse sum(m, n, num + s.num);
    int i = 0, j = 0, k = 0;
    while (i < num && j < s.num) {
        if (ele[i].i < s.ele[j].i)
            sum.ele[k++] = ele[i++];
        else if (ele[i].i > s.ele[j].i)
            sum.ele[k++] = s.ele[j++];
        else if (ele[i].j < s.ele[j].j)
            sum.ele[k++] = ele[i++];
        else if (ele[i].j > s.ele[j].j)
            sum.ele[k++] = s.ele[j++];
        else {
            sum.ele[k] = ele[i];
            sum.ele[k++].x = ele[i++].x + s.ele[j++].x;
        }
    }
    for (; i < num; i++) sum.ele[k++] = ele[i];
    for (; j < s.num; j++) sum.ele[k++] = s.ele[j];
    sum.num = k;
    return sum;
}

int main() {
    Sparse s1(5, 5, 5), s2(5, 5, 5);
    cin >> s1;
    cin >> s2;
    Sparse s3 = s1 + s2;
    cout << "First matrix\n" << s1;
    cout << "Second matrix\n" << s2;
    cout << "Sum matrix\n" << s3;
    return 0;
}
