#include <iostream>
#include <vector>
using namespace std;

// Dutch national flag: one pass, O(1) space
void sortColors(vector<int> &a) {
    int lo = 0, mid = 0, hi = (int)a.size() - 1;
    while (mid <= hi) {
        if (a[mid] == 0)      swap(a[lo++], a[mid++]);
        else if (a[mid] == 1) mid++;
        else                  swap(a[mid], a[hi--]);
    }
}

int main() {
    vector<int> a = {2, 0, 2, 1, 1, 0, 1, 2, 0};
    sortColors(a);
    for (int x : a) cout << x << ' ';
    cout << endl;
}
