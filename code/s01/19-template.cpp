#include <iostream>
using namespace std;

template <class T>
class Arithmetic {
private:
    T a, b;
public:
    Arithmetic(T a, T b);
    T add();
    T sub();
};

template <class T>
Arithmetic<T>::Arithmetic(T a, T b) { this->a = a; this->b = b; }  // this-> separates member from parameter

template <class T>
T Arithmetic<T>::add() { return a + b; }

template <class T>
T Arithmetic<T>::sub() { return a - b; }

int main() {
    Arithmetic<int> ar(10, 5);
    cout << "int  : " << ar.add() << " " << ar.sub() << "\n";
    Arithmetic<float> af(1.5f, 1.25f);
    cout << "float: " << af.add() << " " << af.sub() << "\n";
    return 0;
}
