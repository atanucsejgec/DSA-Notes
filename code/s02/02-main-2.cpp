#include <iostream>
using namespace std;

int main() {
    int sum = 0;                  // breakpoint here
    int A[] = {1, 2, 5, 8, 9};
    for (int x : A)
        sum = sum + x;            // watch x and sum change
    cout << sum << endl;
    return 0;
}
