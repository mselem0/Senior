# يوم 3 — Loops و if

```c++
#include <iostream>
using namespace std;

int main() {
    int numb;

    cout << "Enter a number: ";
    cin >> numb;
    cout << "numb<10 is " (numb < 10) << endl;
    cout << "numb>10 is " (numb > 10) << endl;
    cout << "numb==10 is " (numb == 10) << endl;
    return 0;
}

```

```c++
#include <iostream>
using namespace std;

int main() {
    int jane = 44;
    int harry = 12;

    cout << (jane == harry) << endl;
    cout << (jane <= harry) << endl;
    cout << (harry <= 12) << endl;
    cout << (jane > harry) << endl;
    cout << (harry != 12) << endl;
    cout << (jane >= 44) << endl;
    cout << (7 < harry) << endl;
    cout << 0 << endl;
    cout << 44 << endl;
    return 0;
}

```

```c++
#include <iostream>
using namespace std;

int main() {
    int j;

    for (j=0; j<15; j++) 
        cout << j * j << " ";
        cout << endl;
    
    return 0;
}

```


```c++
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int numb;

    for (numb=1; numb<=10; numb++) {
        cout << setw(4) << numb;
        int cube  = numb*numb*numb;
        cout << setw(6) << cube << endl;
    }
    
    return 0;
}
```

```c++
#include <iostream>
using namespace std;

int main() {
   unsigned int numb;
    unsigned long fact=1; // long for larger numbers

    cout << "Enter a number: ";
    cin >> numb;

    for(int j=numb; j>0; j--)
        fact *=j;
    cout << "Factorial is " << fact << endl;    
    return 0;
}
```

```c++
#include <iostream>
using namespace std;

int main() {
    for (j=0, alpha=100; j<50; j++, beta--)
    return 0;
}
```

```c++
#include <iostream>
using namespace std;

int main() {
    int n = 99;

    while(n != 0)
        cin >> n;
    cout << endl;
    return 0;
}
```

```c++
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int pow=1;
    int numb=1;

    while( pow<10000 ) {
        cout << setw(2) << numb;
        cout << setw(5) << pow << endl;
        ++numb;
        pow = numb*numb*numb*numb;
    }
    cout << endl;
    return 0;
}
```

```c++
#include <iostream>
using namespace std;

int main() {
    const unsigned long limit = 4294967295;
    unsigned long next = 0;
    unsigned long last = 1;

    while( next < limit / 2 ) {
        cout << last << " "; // display last term
        long sum = next + last; // add last two terms
        next = last;
        last = sum;
    }
    return 0;
}
```

```c++
#include <iostream>
using namespace std;

int main() {
    long dividend, divisor;
    char ch;

    do {
        cout << "Enter dividend: "; cin >> dividend;
        cout << "Enter divisor: "; cin >> divisor;
        cout << "Quotation is " << dividend / divisor;
        cout << ", Remainder is " << dividend % divisor;

        cout << "\nDo another? (y/n): ";
        cin >> ch;
    } while( ch != 'n' );
    
    return 0;
}
```

```c++
#include <iostream>
using namespace std;

int main() {
    int x;

    cout << "Enter a number: ";
    cin >> x;
    if (x > 100)
        cout << "That number is greater than 100\n";
    return 0;
}
```

```c++
#include <iostream>
using namespace std;

int main() {
    int x;

    cout << "Enter a number: ";
    cin >> x;
    if (x > 100) {
        cout << "The number " << x;
        cout << " is greater than 100\n";
    }
    return 0;
}
```

```c++
#include <iostream>
using namespace std;

int main() {
    unsigned long n, j;
    cout << "Enter a number: ";
    cin >> n;
    for(j=2; j <= n/2; j++)
        if(n%j == 0) {
            cout << "It's not prime; divisble by " << j << endl;
            exit(0); // exit the program
        }
    cout << "It's prime\n";
    return 0;
}
```