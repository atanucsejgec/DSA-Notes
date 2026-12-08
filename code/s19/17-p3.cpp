#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

struct Student { string name; int marks; };

int main() {
    vector<Student> s = {{"Ravi", 82}, {"Anu", 91}, {"Joy", 82}, {"Mita", 75}, {"Sam", 91}};

    // stable_sort keeps equal marks in their original order (stable)
    stable_sort(s.begin(), s.end(),
                [](const Student &a, const Student &b) { return a.marks > b.marks; });
    for (auto &x : s) cout << x.name << ' ' << x.marks << endl;

    vector<int> v = {5, 1, 4, 2, 3};
    sort(v.begin(), v.end());                 // introsort, O(n log n)
    for (int x : v) cout << x << ' ';
    cout << endl;
}
