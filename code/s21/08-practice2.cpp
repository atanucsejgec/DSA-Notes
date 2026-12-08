#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n = 7;
    vector<pair<int,int>> e = {{1,2},{1,3},{1,4},{2,3},{3,4},{3,5},{4,5},{5,6},{5,7}};
    vector<vector<int>> adj(n + 1);
    for (auto [u, v] : e) { adj[u].push_back(v); adj[v].push_back(u); }

    vector<int> dist(n + 1, -1);
    queue<int> q;
    dist[1] = 0; q.push(1);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u])
            if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); }
    }
    for (int v = 1; v <= n; v++) cout << v << ":" << dist[v] << " ";
    cout << "\n";
}
