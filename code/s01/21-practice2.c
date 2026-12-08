#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Student { int roll; char name[20]; float marks; };

int main(void) {
    int n = 3;
    struct Student *s = (struct Student *)malloc(n * sizeof(struct Student));
    const char *names[] = {"Asha", "Ravi", "Meena"};
    float marks[] = {81.5f, 92.0f, 77.25f};
    for (int i = 0; i < n; i++) {
        s[i].roll = i + 1;
        strcpy(s[i].name, names[i]);
        s[i].marks = marks[i];
    }
    int top = 0;
    for (int i = 1; i < n; i++)
        if (s[i].marks > s[top].marks) top = i;
    printf("Topper: %s (roll %d) %.2f\n", s[top].name, s[top].roll, s[top].marks);
    free(s);
    return 0;
}
