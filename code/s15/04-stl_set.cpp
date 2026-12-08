#include <iostream>
#include <set>
using namespace std;

int main() {
    set<int> s = {9, 15, 5, 20, 16, 8, 12, 3, 6};
    s.insert(15);                       // duplicate ignored, like our Insert
    s.erase(9);                         // delete
    for (int x : s) cout << x << " ";   // inorder = sorted
    cout << "\n";
    cout << "find 12: " << (s.count(12) ? "yes" : "no") << "\n";
    cout << "successor of 13: " << *s.lower_bound(13) << "\n";
    cout << "predecessor of 13: " << *prev(s.lower_bound(13)) << "\n";
}
