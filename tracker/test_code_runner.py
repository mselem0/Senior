"""Tests for tracker/code_runner.py native interactive C++20 and Python 3 runner."""

import os
import sys
import threading
import time
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import code_runner  # noqa: E402


CIRCLE_CPP = """#include <iostream>
using namespace std;

int main() {
    float rad;
    const float PI = 3.14159F;

    cout << "Enter radius of circle: ";
    cin >> rad;
    float area = PI * rad * rad;
    cout << "Area is " << area << endl;
    return 0;
}
"""


class CodeRunnerTests(unittest.TestCase):
    def test_capabilities_detects_compilers(self):
        caps = code_runner.capabilities()
        self.assertTrue(caps["native"])
        self.assertIsNotNone(caps["cpp"])
        self.assertIsNotNone(caps["python"])
        self.assertEqual(caps["cpp"]["std"], "c++20")

    def test_cpp_interactive_prompt_before_input(self):
        res = code_runner.start_session("cpp", CIRCLE_CPP)
        self.assertTrue(res["ok"], res)
        sid = res["id"]

        events = []
        prompt_seen = threading.Event()

        def consume():
            for ev in code_runner.stream_events(sid):
                events.append(ev)
                if ev.get("type") == "stdout" and "Enter radius of circle:" in ev.get("data", ""):
                    prompt_seen.set()

        t = threading.Thread(target=consume, daemon=True)
        t.start()

        self.assertTrue(prompt_seen.wait(timeout=5.0), "Prompt did not stream before input!")
        inp_res = code_runner.send_input(sid, "5\n")
        self.assertTrue(inp_res["ok"], inp_res)
        t.join(timeout=5.0)
        self.assertFalse(t.is_alive())

        out = "".join(e["data"] for e in events if e.get("type") == "stdout")
        exit_ev = [e for e in events if e.get("type") == "exit"][-1]
        self.assertIn("Enter radius of circle:", out)
        self.assertIn("Area is 78.5397", out)
        self.assertEqual(exit_ev["code"], 0)

    def test_cpp_multi_prompt_interactive(self):
        src = """#include <iostream>
using namespace std;
int main() {
    int a, b;
    cout << "A: ";
    cin >> a;
    cout << "B: ";
    cin >> b;
    cout << "SUM=" << (a + b) << endl;
    return 0;
}
"""
        res = code_runner.start_session("cpp", src)
        self.assertTrue(res["ok"], res)
        sid = res["id"]

        events = []
        saw_a = threading.Event()
        saw_b = threading.Event()

        def consume():
            text = ""
            for ev in code_runner.stream_events(sid):
                events.append(ev)
                if ev.get("type") == "stdout":
                    text += ev["data"]
                    if "A:" in text:
                        saw_a.set()
                    if "B:" in text:
                        saw_b.set()

        t = threading.Thread(target=consume, daemon=True)
        t.start()
        self.assertTrue(saw_a.wait(timeout=5.0))
        code_runner.send_input(sid, "12\n")
        self.assertTrue(saw_b.wait(timeout=5.0))
        code_runner.send_input(sid, "30\n")
        t.join(timeout=5.0)

        out = "".join(e["data"] for e in events if e.get("type") == "stdout")
        self.assertIn("SUM=42", out)

    def test_cpp_eof_terminates_while_cin_loop(self):
        src = """#include <iostream>
using namespace std;
int main() {
    long long x, sum = 0;
    while (cin >> x) sum += x;
    cout << "TOTAL=" << sum << endl;
    return 0;
}
"""
        res = code_runner.start_session("cpp", src)
        self.assertTrue(res["ok"], res)
        sid = res["id"]

        events = []
        t = threading.Thread(target=lambda: events.extend(code_runner.stream_events(sid)), daemon=True)
        t.start()
        time.sleep(0.1)
        code_runner.send_input(sid, "10 20 30\n")
        time.sleep(0.05)
        code_runner.send_input(sid, "", eof=True)
        t.join(timeout=5.0)

        out = "".join(e["data"] for e in events if e.get("type") == "stdout")
        exit_ev = [e for e in events if e.get("type") == "exit"][-1]
        self.assertIn("TOTAL=60", out)
        self.assertEqual(exit_ev["code"], 0)

    def test_cpp_compile_error_extracts_line(self):
        bad = """#include <iostream>
int main() {
    int x = 5
    return 0;
}
"""
        res = code_runner.start_session("cpp", bad)
        self.assertFalse(res["ok"])
        self.assertEqual(res["stage"], "compile")
        self.assertIsNotNone(res["line"])
        self.assertIn(";", res["message"] + res["stderr"])

    def test_infinite_loop_stop_and_cleanup(self):
        src = "int main() { while (true) {} return 0; }\n"
        res = code_runner.start_session("cpp", src)
        self.assertTrue(res["ok"], res)
        sid = res["id"]
        sess = code_runner._SESSIONS[sid]
        tmpdir_path = sess.tmpdir.name
        self.assertTrue(os.path.isdir(tmpdir_path))

        events = []
        t = threading.Thread(target=lambda: events.extend(code_runner.stream_events(sid)), daemon=True)
        t.start()
        time.sleep(0.15)
        code_runner.stop_session(sid)
        t.join(timeout=5.0)
        self.assertFalse(t.is_alive())
        self.assertTrue(any(e.get("type") == "exit" for e in events))
        self.assertFalse(os.path.exists(tmpdir_path))

    def test_python_interactive_input(self):
        src = 'name = input("Name: ")\nprint(f"Hello, {name}!")\n'
        res = code_runner.start_session("python", src)
        self.assertTrue(res["ok"], res)
        sid = res["id"]

        events = []
        prompt_seen = threading.Event()

        def consume():
            for ev in code_runner.stream_events(sid):
                events.append(ev)
                if ev.get("type") == "stdout" and "Name:" in ev.get("data", ""):
                    prompt_seen.set()

        t = threading.Thread(target=consume, daemon=True)
        t.start()
        self.assertTrue(prompt_seen.wait(timeout=5.0))
        code_runner.send_input(sid, "Mohamed\n")
        t.join(timeout=5.0)

        out = "".join(e["data"] for e in events if e.get("type") == "stdout")
        self.assertIn("Hello, Mohamed!", out)


if __name__ == "__main__":
    unittest.main()
