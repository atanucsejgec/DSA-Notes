#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
using namespace std;

int main() {
    vector<int> v = {7, 2, 9, 4, 1};
    sort(v.begin(), v.end());                    // ascending
    for (int x : v) cout << x << ' ';
    cout << endl;
    sort(v.begin(), v.end(), greater<int>());    // descending
    for (int x : v) cout << x << ' ';
    cout << endl;
    int A[] = {5, 3, 8, 1};
    sort(A, A + 4);                              // works on plain arrays too
    for (int x : A) cout << x << ' ';
    cout << endl;
}
