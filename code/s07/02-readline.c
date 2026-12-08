#include <stdio.h>
#include <string.h>

int main(void) {
    char name[50];
    printf("Enter your name: ");
    if (fgets(name, sizeof name, stdin)) {
        name[strcspn(name, "\n")] = '\0';     // remove the Enter key
        printf("Welcome %s\n", name);
    }
    return 0;
}
