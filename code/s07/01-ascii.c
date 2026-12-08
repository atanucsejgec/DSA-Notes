#include <stdio.h>

int main(void) {
    char temp = 'A';                 // single quotes for a character
    printf("%c %d\n", temp, temp);   // same byte, printed two ways
    printf("%c %d\n", 'a', 'a');
    printf("%c %d\n", '0', '0');
    printf("'a' - 'A' = %d\n", 'a' - 'A');
    printf("digit '7' as number = %d\n", '7' - '0');
    return 0;
}
