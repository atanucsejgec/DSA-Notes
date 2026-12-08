#include <stdio.h>

void fun2(int i) {
    int a = i * 2;
    printf("  fun2 frame: i=%d a=%d\n", i, a);
}

void fun1(int x) {
    int y = x + 1;
    printf(" fun1 frame: x=%d y=%d -> calling fun2\n", x, y);
    fun2(y);
    printf(" back in fun1 (fun2's frame is gone)\n");
}

int main(void) {
    int a = 10;
    float b = 2.5f;
    printf("main frame: a=%d b=%.1f -> calling fun1\n", a, b);
    fun1(a);
    printf("back in main\n");
    return 0;
}
