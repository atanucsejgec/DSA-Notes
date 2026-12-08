#include <iostream>
using namespace std;

template <class T>
class Pair {
    T first, second;
public:
    Pair(T a, T b) : first(a), second(b) {}
    T getMax() { return first > second ? first : second; }
    void swapThem() { T t = first; first = second; second = t; }
    void show() { cout << first << " " << second << "\n"; }
};

int main() {
    Pair<int> p(3, 8);
    cout << "max " << p.getMax() << "\n";
    p.swapThem(); p.show();
    Pair<char> c('x', 'b');
    cout << "max " << c.getMax() << "\n";
    return 0;
}
