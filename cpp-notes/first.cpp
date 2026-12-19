// comment.cpp
// test comments
// #include <iostream>
// using namespace std;

// int main() {
//     cout << "Every age has a language of its own \
//      sdsdds";
//     return 0;
// }

// #include <iostream>
// using namespace std;

// int main() {
//     // int16_t var1;              //define var1
//     // int var2;              //define var2

//     // var1 = 20;              // assign value to var1
//     // var2 = var1 + 10;       // assign value to var2
//     // cout << "Var1+10 is ";  // output text
//     // cout << var2 << endl;   // output value for var2
//     // return 0;

//     // char charVar1 = 'A';   // define char variable as character
//     // char charVar2 = '\t'; // define char variable as tab

//     // cout << charVar1;
//     // cout << charVar2;

//     // charVar1 = 'B'; // set char variable to char constant
//     // cout << charVar1; // display character
//     // cout << '\n';

//     // cout << "\"Run, Spot, run, \" she said. ";
//     // return 0;

// }

// fahren.cpp
// demonstrates cin, newline
// #include <iostream>
// using namespace std;

// int main() {
//     // int ftemp;      //for temprature in fahrenheit

//     // cout << "Enter temp in fahren: ";
//     // cin >> ftemp;
//     // int ctemp = (ftemp-32) * 5 / 9;
//     // cout << "Equiv in Celsius is :" << ctemp << '\n';
//     // return 0;

//     cout << '\xB2';
//     return 0;
// }

// #include <iostream>
// using namespace std;

// int main() {
//     float rad;
//     const float PI = 3.14159F;

//     cout << "Enter radius of circle: ";
//     cin >> rad;
//     float area = PI * rad * rad;
//     cout << "Area is " << area << "m" << endl;
//     return 0;
// }

#include <iomanip>
#include <iostream>
#include <cmath>

using namespace std;

int main() {
    long pop1 = 2425785, pop2 = 47, pop3 = 9761;

    cout << setw(8) << "Location" << setw(12) << "Population " << endl
         << setw(8) << "Portcity " << setw(12) << pop1 << endl
         << setw(8) << "Hightown " << setw(12) << pop2 << endl
         << setw(8) << "Lowville " << setw(12) << pop3 << endl;
    return 0;
}