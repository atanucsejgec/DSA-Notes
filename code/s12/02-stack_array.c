#include <stdio.h>
#include <stdlib.h>

struct Stack {
    int size;
    int top;
    int *S;
};

void create(struct Stack *st, int size) {
    st->size = size;
    st->top = -1;
    st->S = (int *)malloc(st->size * sizeof(int));
}

void display(struct Stack st) {
    for (int i = st.top; i >= 0; i--)   // from top to bottom
        printf("%d ", st.S[i]);
    printf("\n");
}

void push(struct Stack *st, int x) {
    if (st->top == st->size - 1)
        printf("Stack overflow\n");
    else {
        st->top++;
        st->S[st->top] = x;
    }
}

int pop(struct Stack *st) {
    int x = -1;
    if (st->top == -1)
        printf("Stack underflow\n");
    else
        x = st->S[st->top--];
    return x;
}

int peek(struct Stack st, int pos) {
    int x = -1;
    if (st.top - pos + 1 < 0)
        printf("Invalid position\n");
    else
        x = st.S[st.top - pos + 1];
    return x;
}

int isEmpty(struct Stack st) { return st.top == -1; }
int isFull(struct Stack st)  { return st.top == st.size - 1; }
int stackTop(struct Stack st) { return st.top == -1 ? -1 : st.S[st.top]; }

int main(void) {
    struct Stack st;
    create(&st, 5);

    push(&st, 10); push(&st, 20); push(&st, 30);
    push(&st, 40); push(&st, 50);
    push(&st, 60);                       // 6th push: no space

    display(st);
    printf("peek(2) = %d\n", peek(st, 2));
    printf("popped %d\n", pop(&st));
    printf("top now %d, full? %d\n", stackTop(st), isFull(st));
    display(st);

    free(st.S);
    return 0;
}
