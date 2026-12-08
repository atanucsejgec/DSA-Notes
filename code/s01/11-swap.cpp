#include <iostream>
using namespace std;

void swapValue(int a, int b)   { int t = a; a = b; b = t; }
void swapAddress(int *a, int *b) { int t = *a; *a = *b; *b = t; }
void swapRef(int &a, int &b)   { int t = a; a = b; b = t; }

int main() {
    int x = 10, y = 20;
    swapValue(x, y);    cout << "by value    : " << x << " " << y << "\n";
    swapAddress(&x, &y); cout << "by address  : " << x << " " << y << "\n";
    swapRef(x, y);      cout << "by reference: " << x << " " << y << "\n";
    return 0;
}
