#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int main() {
    vector<int> a = {1, 2, 3, -2, 2};
    vector<int> P(a.size() + 1, 0);
    for (size_t i = 0; i < a.size(); i++) P[i + 1] = P[i] + a[i];
    cout << "sum a[1..3] = " << P[4] - P[1] << "\n";

    int k = 3, count = 0, run = 0;                // subarrays with sum k
    unordered_map<int, int> seen{{0, 1}};
    for (int x : a) {
        run += x;
        if (seen.count(run - k)) count += seen[run - k];
        seen[run]++;
    }
    cout << "subarrays with sum 3: " << count << "\n";
}
