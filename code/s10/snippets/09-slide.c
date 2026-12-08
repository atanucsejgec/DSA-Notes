while (p != NULL) {
    r = q;          // slide r to q
    q = p;          // slide q to p
    p = p->next;    // slide p ahead (p saves the rest of the list)
    q->next = r;    // turn q's link backwards
}
first = q;
