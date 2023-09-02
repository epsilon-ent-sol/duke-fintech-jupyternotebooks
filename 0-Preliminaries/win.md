# FinTech 510 Class Environment Installation Instructions: Windows 10/11

Prior to following these instructions, make sure you have completed:

-   Configure Gitlab

-   Install WSL

  ----------------------------------------------------------------------------------------------------------------------------
  Open Ubuntu 22.0/WSL -- should now be available in your    ![Microsoft
  start menu.                                                Apps](./winmedia/media/image2.png){width="0.9508202099737533in"
                                                             height="0.9508202099737533in"}
  ---------------------------------------------------------- -----------------------------------------------------------------

  ----------------------------------------------------------------------------------------------------------------------------

In this document, we will use "\$" to represent the command prompt. You
will not need to type it in. You will need to type in most of the text
in the Consolas font.

1.  First, we must install Python 3.11 in your Ubuntu environment. From
    the console (i.e., the WSL / Ubuntu window), execute the following
    commands: (Instructions are from
    <https://computingforgeeks.com/how-to-install-python-on-ubuntu-linux-system/>)

sudo apt update && sudo apt upgrade -y

sudo apt install software-properties-common -y

sudo add-apt-repository ppa:deadsnakes/ppa -y

sudo apt install python3.11 python3.11-full -y

The first line updates a listing of current software that's available to
be installed or updated within the Linux environment. Then it updates
any installed software. The second line installs new commands that make
it easier to manage different software repositories. The third line
installs a [popular
repository](https://askubuntu.com/questions/1398568/installing-python-who-is-deadsnakes-and-why-should-i-trust-them)
for Python versions packaged for Ubuntu:
<https://launchpad.net/~deadsnakes/+archive/ubuntu/ppa>. This repository
has the latest versions of Python available unlike those directly
available in the standard Ubuntu repositories. The final line actually
performs the Python 3.11 install.

2.  You can then validate the installation by typing in the following
    from the command-line

python3.11 \--version

You should see a response similar to

Python 3.11.5

3.  Install the general development tools for Ubuntu:

sudo apt install build-essential valgrind clang cmake lldb gdb -y

4.  Install a utility to allow us to access the logged-in Windows user
    name (this step may have been completed during the WSL install):

sudo apt install \--no-install-recommends wslu -y

5.  Install catch2, a testing framework for C++:

cd

mkdir temp

cd temp

git clone \--branch v3.1.1 \--single-branch
https://github.com/catchorg/Catch2.git && \\ cd Catch2 && \\

CC=/usr/bin/clang CXX=/usr/bin/clang++ cmake -Bbuild -DBUILD_TESTING=OFF
&& \\ cmake \--build build/ && \\

cd build/ && \\

cpack -G DEB -D CPACK_PACKAGE_FILE_NAME=\"Catch2\"

sudo dpkg -i Catch2.deb

cd

rm -rf temp

6.  Configure your git installation. Change the values appropriately

> git config \--global user.name \"Enter Your Name\"
>
> git config \--global user.email \"your_email_address@duke.edu\"
>
> git config \--global credential.helper store

7.  Next, we'll clone (copy) the gitlab student repositor that you
    created earlier. We will put this under your documents folder within
    Windows so that you can easily access files. You need to replace
    "YOUR_NET_ID" with your actual value (e.g., jbs108). The initial and
    last quote in the second line is actually a back tick (upper left of
    your keyboard). This allows the results of the command to be placed
    into a variable.

cd

WIN_HOME=\`wslpath \"\$(wslvar USERPROFILE)\"\`

mkdir \"\$WIN_HOME\"/Documents/fintech510

cd \"\$WIN_HOME\"/Documents/fintech510

git clone
https://gitlab.oit.duke.edu/YOUR_NET_ID/fintech510-studentrepository.git

> For the username, enter your NetID. For the password, enter the value
> of the personal access token you created. Your output should look
> something like this:

+-----------------------------------------------------------------------+
| \~ \$ cd                                                              |
|                                                                       |
| \~ \$ WIN_HOME=\`wslpath \"\$(wslvar USERPROFILE)\"\`                 |
|                                                                       |
| \~ \$ mkdir \"\$WIN_HOME\"/Documents/fintech510                       |
|                                                                       |
| \~ \$ cd \"\$WIN_HOME\"/Documents/fintech510                          |
|                                                                       |
| fintech510 % git clone                                                |
| https://gitlab.oit.duke.edu/jbs108/fintech510-studentrepository.git   |
|                                                                       |
| Cloning into \'fintech510-studentrepository\'\...                     |
|                                                                       |
| Username for \'https://gitlab.oit.duke.edu\': jbs108                  |
|                                                                       |
| Password for \'https://jbs108@gitlab.oit.duke.edu\':                  |
|                                                                       |
| remote: Enumerating objects: 209, done.                               |
|                                                                       |
| remote: Counting objects: 100% (9/9), done.                           |
|                                                                       |
| remote: Compressing objects: 100% (4/4), done.                        |
|                                                                       |
| remote: Total 209 (delta 1), reused 9 (delta 1), pack-reused 200      |
|                                                                       |
| Receiving objects: 100% (209/209), 2.80 MiB \| 5.86 MiB/s, done.      |
|                                                                       |
| Resolving deltas: 100% (75/75), done.                                 |
|                                                                       |
| fintech510 %                                                          |
+=======================================================================+
+-----------------------------------------------------------------------+

> To explain those commands, we first created a fintech510 folder in
> your Windows Documents folder. Then in Ubuntu/WSL, we created a link
> in the home directory of Ubuntu to that folder. The purpose of the
> fintech510 folder is to organize all of the resources and projects for
> the class into a single directory on your computer.
>
> We then cloned (i.e., made a copy) of the student Git repository for
> FinTech 510. The repository contains the Jupyter Python Notebooks,
> which content most of the materials and exercises for the first half
> of the class. This git repository also contains resources for your
> assignments.

8.  Next, we need to install the Python environment for the course.

cd \~

mkdir fintech510

cd fintech510

WIN_HOME=\`wslpath \"\$(wslvar USERPROFILE)\"\`

ln -s \"\$WIN_HOME\"/Documents/fintech510/fintech510-studentrepository
repo

python3.11 -m venv classenv

source classenv/bin/activate

pip install \--upgrade pip setuptools wheel

pip install -r repo/notebooks/requirements.txt

cat \> startJuypter.sh \<\< EOF

#!/bin/bash

source classenv/bin/activate

jupyter notebook \--notebook-dir= \~/fintech510/repo/notebooks/

EOF

chmod 755 startJuypter.sh

> Several things were performed with those commands:

1.  Under your home directory within WSL, we created a directory called
    "fintech510".

2.  We then linked to the student repository in the Window.

3.  We then created a Python virtual environment for the class. This
    virtual environment allows us to separately manage any library
    installs need for the class. If you use Python elsewhere, the
    virtual environment will help prevent conflicts with any resources
    that use may have.

4.  The final two commands in the first set of commands install the
    dependencies used for the class. pip stands for Package Installer
    for Python and is the most predominantly used installer in the
    Python community.

5.  The last set of commands created a script file to make it easier to
    start the Jupyter Notebook environment on your computer. In the
    future, to start that service, type these commands:

> cd \~/fintech510
>
> ./startJupyter.sh
>
> These two commands will not work for you if your WSL environment is
> currently running as the root user. You can tell if you are root if it
> is part of the command prompt or you can run the command "whoami",
> which would return root. One fix is to re-configure WSL so that the
> user created during the install process -- step #6 of the WSL
> instructions is the user logged into the environment by default. For
> this fix, open a powershell window and execute:
>
> ubuntu2204.exe config \--default-user \<NETID\>
>
> replacing \<NETID\> with the username used when installing WSL.
>
> The second alternative is to allow the root user access to run the
> scripts. (Side note: In a production or industry settting, this is
> extremely discouraged as it allows scripts running in Jupyter full
> access to the environment as the root / administrative user. You'll
> need to add an additional flag to allow the Jupyter server to run as
> the root user. Here's the replacement shell script:
>
> cat \> startJuypter.sh \<\< EOF
>
> #!/bin/bash
>
> source classenv/bin/activate
>
> jupyter notebook \--allow-root \--notebook-dir=
> \~/fintech510/repo/notebooks/
>
> EOF
>
> chmod 755 startJuypter.sh
>
> Finally, you can execute these notebooks within VS Code, skipping the
> Jupyter server.

6.  If you need to use the Python environment from the command-line
    perform these commands:

> cd \~/fintech510
>
> source classenv/bin/activate

**Note:** If Jupyter does not appear in a browser window, you can copy
and past the URLs from the WSL terminal window. This URL looks like
http://127.0.0.1:8888/tree?token=6ed2467a75d4e8ecf5b3db880b46373f84dcc2a58dcb38df

## VS Code Installation and Configuration

1.  Following the instructions at
    <https://code.visualstudio.com/docs/setup/windows>

This will download an installer that you will need to execute. You can
accept the defaults. On the "Select Additional Tasks" panel, you may
want to select some of the other items.

2.  Launch VSCode.

3.  Next, we need to install several extensions for VSCode. Along the
    left-hand navigation bar, click the "extensions" icon (looks like 4
    boxes, with the top right separated from the rest).

![](./winmedia/media/image3.png){width="4.169403980752406in"
height="1.5149726596675415in"}

4.  Install these Extensions: Python, Python Extension Pack, C/C++,
    C/C++ Extension Pack, Jupyter, and Remote Development.

5.  Close your Ubuntu/WSL terminal window and start a new one. In the
    terminal, run these commands:

cd \~/fintech510

code .

This last step can be repeated to start VSCode whenever you need. You
can also start VSCode from Windows and you should be able to access the
fintech510 folder (by default VSCode opens the last folder location or
by using "Recent" section.

6.  You will also need to install these extensions into the WSL
    environment. Click on the extensions icon. You should see a button
    under your "Local -- Installed" extensions to install that extension
    in WSL. Make sure the following are installed in the WSL
    environment: Python, Python Extension Pack, C/C++, C/C++ Extension
    Pack, and Jupyter.

# Starting VS Code 

Use these steps as needed to start VS Code.

1.  Open Ubuntu / WSL.

2.  Execute these commands in that session:

cd \~/fintech510

source classenv/bin/activate

code .

3.  The last commands opens VSCode in the fintech510 folder. The window
    should look similar to -

> ![](./winmedia/media/image4.png){width="6.024570209973754in"
> height="1.650964566929134in"}

For more details on Python environments within VSCode, visit
<https://code.visualstudio.com/docs/python/environments>

## 

# Desktop Shortcuts

Optionally, you can create desktop shortcuts to start Jupyter Notebooks
and VS Code in the correct locations.

For Jupyter Notebooks:

1.  Right-click on your desktop. Select New -\> Shortcut

![](./winmedia/media/image5.png){width="2.466291557305337in"
height="2.8241141732283466in"}

2.  For "Type the location of the item:", enter (all as one line)

C:\\Windows\\System32\\wsl.exe bash -c \"cd \~/fintech510 && source
classenv/bin/activate &&  jupyter lab
\--notebook-dir=fintech510-studentrepository/notebooks\"

![](./winmedia/media/image6.png){width="2.4668022747156604in"
height="2.0556681977252844in"}

3.  Click "Next". For "Type a name for this shortcut:", you can use a
    name of your choice.

![](./winmedia/media/image7.png){width="3.8032239720034995in"
height="3.166509186351706in"}

4.  Click "Finish". You should have a new Desktop icon:

![](./winmedia/media/image8.png){width="0.9688856080489939in"
height="1.083484251968504in"}

5.  Double-click on the icon to start Jupyter Notebooks. The first time
    you may be asked which browser to use. Select either Edge or Chrome.
    If a browser window does not appear, copy and paste one of the links
    in the logs within the console window that was opened into your
    browser:

![](./winmedia/media/image9.png){width="6.5in"
height="1.2895833333333333in"}

For VS Code,

Repeat the above steps, but in "Type the location of the item:" use

C:\\Windows\\System32\\wsl.exe bash -c \"cd
\~/fintech510/fintech510-studentrepository && code .\"
