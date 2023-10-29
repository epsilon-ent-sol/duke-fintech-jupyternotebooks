#include <iostream>
#include <string>
using namespace std;

int main(int argc, char *argv[]) {
    cout << 1842 << '\t' << std::hex << 1842 << '\t' << std::oct << 1842 << '\n';
    cout << showbase << std::dec;          // show bases, start with decimal
    cout << 1842 << '\t' << std::hex << 1842 << '\t' << std::oct << 1842 << '\n';
    
    return EXIT_SUCCESS;
}