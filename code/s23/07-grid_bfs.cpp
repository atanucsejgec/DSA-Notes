#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    vector<string> g = {"110", "010", "001"};
    int R = g.size(), C = g[0].size(), islands = 0;
    int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (g[r][c] != '1') continue;
            islands++;
            queue<pair<int,int>> q; q.push({r, c}); g[r][c] = '0';
            while (!q.empty()) {
                auto [x, y] = q.front(); q.pop();
                for (int d = 0; d < 4; d++) {
                    int nx = x + dr[d], ny = y + dc[d];
                    if (nx >= 0 && nx < R && ny >= 0 && ny < C && g[nx][ny] == '1') {
                        g[nx][ny] = '0';             // mark when pushing
                        q.push({nx, ny});
                    }
                }
            }
        }
    cout << "islands = " << islands << "\n";
}
