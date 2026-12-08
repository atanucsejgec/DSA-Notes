#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Node {
    char data;
    struct Node *next;
} *top = NULL;

void push(char x) {
    struct Node *t = (struct Node *)malloc(sizeof(struct Node));
    t->data = x;
    t->next = top;
    top = t;
}

char pop(void) {
    char x = -1;
    if (top) {
        struct Node *t = top;
        top = top->next;
        x = t->data;
        free(t);
    }
    return x;
}

int pre(char x) {
    if (x == '+' || x == '-') return 1;
    if (x == '*' || x == '/') return 2;
    return 0;
}

int isOperand(char x) {
    return !(x == '+' || x == '-' || x == '*' || x == '/');
}

char *convert(const char *infix) {
    int len = strlen(infix);
    char *postfix = (char *)malloc((len + 1) * sizeof(char));
    int i = 0, j = 0;
    while (infix[i] != '\0') {
        if (isOperand(infix[i]))
            postfix[j++] = infix[i++];
        else {
            if (top == NULL || pre(infix[i]) > pre(top->data))
                push(infix[i++]);
            else
                postfix[j++] = pop();   // i does not move: compare again
        }
    }
    while (top != NULL)
        postfix[j++] = pop();
    postfix[j] = '\0';
    return postfix;
}

int main(void) {
    const char *infix = "a+b*c-d/e";
    char *postfix = convert(infix);
    printf("%s  ->  %s\n", infix, postfix);
    free(postfix);
    return 0;
}
