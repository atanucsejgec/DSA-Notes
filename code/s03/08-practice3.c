#include <stdio.h>

int main(void) {
    int n = 64, c = 0;
    for (int i = 1; i < n; i = i * 2)
        for (int j = 0; j < i; j++)
            c++;
    printf("%d\n", c);
    return 0;
}
