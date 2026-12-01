"""Print the questions, options, correct answers and feedback from a course quiz .html file.
Usage: python3 -I tools/quiz.py "<quiz file.html>" """
import html, json, re, sys

src = open(sys.argv[1], encoding="utf-8").read()
start = src.index('"questions"')
start = src.index("[", start)
data, _ = json.JSONDecoder().raw_decode(src[start:])
clean = lambda s: html.unescape(re.sub(r"<[^>]+>", "", s)).strip()
for i, q in enumerate(data, 1):
    p = q["prompt"]
    right = q.get("correct_response", [])
    print(f"Q{i}. {clean(p['question'])}")
    for letter, ans, fb in zip("abcdefgh", p["answers"], p.get("feedbacks", [""] * 9)):
        mark = "*" if letter in right else " "
        print(f"  {mark}{letter}) {clean(ans)}")
        if fb:
            print(f"      -> {clean(fb)}")
    print()
