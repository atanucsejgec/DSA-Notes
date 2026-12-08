#include <iostream>
using namespace std;

class Hanoi {
    int moves = 0;
public:
    void solve(int n, char from, char via, char to) {
        if (n == 0) return;
        solve(n - 1, from, to, via);
        cout << "disk " << n << ": " << from << " -> " << to << "\n";
        moves++;
        solve(n - 1, via, from, to);
    }
    int count() const { return moves; }
};

int main() {
    Hanoi h;
    h.solve(2, 'A', 'B', 'C');
    cout << "moves = " << h.count() << endl;
    return 0;
}
