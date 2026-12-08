#include <iostream>
using namespace std;

class Rectangle {
private:
    int length, breadth;
public:
    Rectangle() { length = breadth = 1; }                    // default constructor
    Rectangle(int l, int b) { length = l; breadth = b; }     // parameterised constructor
    int area() { return length * breadth; }                  // facilitator
    int perimeter() { return 2 * (length + breadth); }
    int getLength() { return length; }                       // accessor (getter)
    void setLength(int l) { length = l; }                    // mutator (setter)
    ~Rectangle() { cout << "destructor\n"; }                 // destructor
};

int main() {
    Rectangle r(10, 5);
    cout << "Area " << r.area() << "\nPerimeter " << r.perimeter() << "\n";
    r.setLength(20);
    cout << "Length " << r.getLength() << ", area " << r.area() << "\n";
    Rectangle d;
    cout << "Default area " << d.area() << "\n";
    return 0;                        // d then r destroyed: two lines
}
