#include <iostream>
using namespace std;

int main() {
    char c = 'A';
    short s = 1;
    int i = 1000;
    float f = 1.05;
    s = s + c;
    i = i + s;
    f = f + i + c;
    cout << "s: " << s << "\n";
    cout << "i: " << i << "\n";
    cout << "f: " << f << "\n";
}