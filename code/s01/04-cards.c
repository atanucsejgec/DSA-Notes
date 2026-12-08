#include <stdio.h>

struct Card {
    int face;    /* 1..13 */
    int shape;   /* 0 club, 1 spade, 2 diamond, 3 heart */
    int color;   /* 0 black, 1 red */
};

struct Mixed { char c; int x; };

int main(void) {
    struct Card deck[52];                 /* array of structures */
    int k = 0;
    for (int s = 0; s < 4; s++)
        for (int f = 1; f <= 13; f++) {
            deck[k].face = f;
            deck[k].shape = s;
            deck[k].color = (s <= 1) ? 0 : 1;
            k++;
        }
    printf("deck[0]  : face %d shape %d color %d\n", deck[0].face, deck[0].shape, deck[0].color);
    printf("deck[51] : face %d shape %d color %d\n", deck[51].face, deck[51].shape, deck[51].color);
    printf("sizeof(struct Card) = %zu, sizeof(deck) = %zu\n", sizeof(struct Card), sizeof(deck));
    printf("sizeof(struct Mixed) = %zu (1 + 3 padding + 4)\n", sizeof(struct Mixed));
    return 0;
}
