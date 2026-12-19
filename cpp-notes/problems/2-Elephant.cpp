#include <iostream>
using namespace std;

/*
 - Elephant starts from 0
- Elephant can move in one step 1 - 5 positions forward
*/

int main() {
    int x;
    int output;
    cin >> x;

    if (x <= 5) {
        output = 1;
    } else {
        int modularFive = x % 5;

        if (modularFive > 0) {
            output = ((x - modularFive) / 5) + 1;
        } else {
            output = x / 5;
        }
    }

    cout << output << endl;
    return 0;
}

int main() {
    int x = 0;
    if (!(cin >> x)) return 0;

    cout << (x + 4) / 5 << '\n';
    return 0;
}