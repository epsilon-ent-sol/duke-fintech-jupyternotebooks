#include <iostream>
#include <string>
using namespace std; 

int main(S) {
    string name;
    
    cout << "What is your name?" << endl;
    if (getline(cin,name)) {
        cout << "It's nice to meet you, " << name << "XXXXX" << "\n";
    }
    else {
        cout << "No input available\n";
    }
}