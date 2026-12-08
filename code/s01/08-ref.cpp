#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int &r = a;        // r is another name for a
    r++;               // changes a
    cout << a << " " << r << "\n";
    int b = 30;
    r = b;             // NOT re-binding: copies 30 into a
    cout << a << " " << r << " " << b << "\n";
    cout << (&a == &r ? "same address" : "different") << "\n";
    return 0;
}
