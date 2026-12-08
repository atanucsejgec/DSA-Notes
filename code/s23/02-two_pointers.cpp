#include <iostream>
#include <vector>
using namespace std;

// pair in a sorted array with sum == target
int main() {
    vector<int> a = {1, 3, 4, 6, 8, 11};
    int target = 10, i = 0, j = (int)a.size() - 1;
    while (i < j) {
        int s = a[i] + a[j];
        if (s == target) { cout << a[i] << " + " << a[j] << "\n"; break; }
        if (s < target) i++;       // need bigger sum
        else j--;                  // need smaller sum
    }
}
