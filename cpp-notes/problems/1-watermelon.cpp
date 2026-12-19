#include <iostream>
using namespace std;

int main() {
    int w;
    cin >> w;

    if (w % 2 == 0 && w >= 4) {
        cout << "Yes";
    } else {
        cout << "No";
    }

    return 0;
}

