python3 -m venv classenv
source classenv/bin/activate
pip install --upgrade pip setuptools wheel
pip install -r requirements.txt

For WSL, chose which browser to automatically start   (Note, your script may belong in different locations)
by adding one of three following lines to the bottom of your .bashrc file.
export BROWSER='/mnt/c/Program Files/Mozilla Firefox/firefox.exe'
export BROWSER='/mnt/c/Program Files (x86)/Google/Chrome/Application/chrome.exe'
export BROWSER='/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
