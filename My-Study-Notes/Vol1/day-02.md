```c++
#include <iostream>
using namespace std;

int main() {
    int signedVar = 1500000000;
    unsigned int unsignVar = 1500000000;

    signedVar = (signedVar *2) / 3;
    unsignVar = (unsignVar *2) / 3;

    cout << “signedVar = “ << signedVar << endl;
    cout << “unsignVar = “ << unsignVar << endl;

    return 0;
}
```

```c++
#include <iostream>
using namespace std;

int main() {
    int count  = 7;
    float avgWeight = 155.5F;

    double totalWeight = count * avgWeight;
    cout << "TotalWeight=" << totalWeight << endl;
    
    return 0;
}
```

```c++
#include <iostream>
using namespace std;

int main() {
    int intVar = 1500000000;
    intVar = (intVar * 10) / 10;
    cout << "intVar  = " << intVar << endl;

    intVar = 1500000000;
    intVar = (static_cast<double>(intVar) * 10) / 10;
    cout << "intVar  = " << intVar << endl;
    
    return 0;
}
```

```c++
#include <iostream>
using namespace std;

int main() {
    cout << 6 % 8 << endl
        << 7 % 8 << endl
        << 8 % 8 << endl
        << 9 % 8 << endl
        << 10 % 8 << endl;
    return 0;
}
```

```c++
#include <iostream>
using namespace std;

int main() {
    int ans = 27;

    ans += 10;
    cout << ans << ", ";
    ans -= 7;
    cout << ans << ", ";
    ans *= 2;
    cout << ans << ", ";
    ans /= 3;
    cout << ans << ", ";
    ans %= 3;
    cout << ans << ", ";
    return 0;
}
```


```c++
#include <iostream>
using namespace std;

int main() {
    int count = 10;

    cout << "Count=" << count << endl;
     cout << "Count=" << ++count << endl;
     cout << "Count=" << count << endl;
     cout << "Count=" << count++ << endl;
     cout << "Count=" << count << endl;
    
    return 0;
}
```



```c++
#include <iostream>
#include <cmath>
using namespace std;

int main() {
    double number, answer;

    cout << "Enter a number: ";
    cin >> number;
    answer = sqrt(number);
    cout << "Square root is "
        << answer << endl;
    return 0;
}
```







