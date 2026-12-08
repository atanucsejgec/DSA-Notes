#include <iostream>
using namespace std;

struct Rectangle { int length, breadth; };
struct Test { int A[5]; int n; };

int area(Rectangle r)          { r.length++; return r.length * r.breadth; } // copy
void changeLength(Rectangle *p, int l) { p->length = l; }                   // address
void doubleBreadth(Rectangle &r) { r.breadth *= 2; }                       // reference

void fun(Test t) { t.A[0] = 99; }   // array inside a struct is copied too

int main() {
    Rectangle r = {10, 5};
    cout << "area (copy) " << area(r) << ", r.length still " << r.length << "\n";
    changeLength(&r, 20);
    doubleBreadth(r);
    cout << "r = " << r.length << " x " << r.breadth << "\n";

    Test t = {{2, 4, 6, 8, 10}, 5};
    fun(t);
    cout << "t.A[0] still " << t.A[0] << "\n";
    return 0;
}
