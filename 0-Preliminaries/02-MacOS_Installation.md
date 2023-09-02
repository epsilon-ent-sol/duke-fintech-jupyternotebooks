# MacOS Installation


## MacOS command line developer tools.
The MacOS command-line tools provide the C++ compiler and some other
development tools for use during the class.

1.  Open a terminal shell window. Click on the Launchpad and then search
    for "terminal" if you do not already have an icon for this.

2.  In the terminal window, type "xcode-select ---install" and hit
    "return".
<p align="center">
<img src="macos_media/image1.png" width="400" alt="xcode-select install ask"></img>
</p>

3.  Click on "Agree" for the License Agreement

4.  Wait for the install process to complete. A dialog box will appear
    with the message "The software was installed.". Click "Done"

<p align="center">
<img src="macos_media/image2.png" width="380" alt="xcode-select install ask"></img>
</p>


##  Python
1. Open browser window (e.g., Safari) and visit https://python.org

2. Mouse over "Downloads" The page should recognize that you are using macOS. "Under Download for macOS, click on the button "Python 3.11.4". (The version number may change. You want the latest stable version. Allow downloads from this site if the message box appears. The installer will download and be placed in your downloads folder.
<p align="center">
<img src="macos_media/image3.png" width="500" alt="Python Download Page"></img>
</p>

3. Double-click on the package installer to start the process. The following dialog will appear:

<p align="center">
<img src="macos_media/image4.png" width="380" alt="Python Installation Dialog"></img>
</p>

4.  Click "Continue" as necessary to go through the Read Me and License screens. Agree to the terms of the software license agreement. On the "Installation Type" screen, use the current defaults -- there is no reason to customize and then click "Install".

<p align="center">
<img src="macos_media/image5.png" width="380" alt="xcode-select install ask"></img>
</p>

5.  In the Finder window that appears, double-click on "Install
    Certificates.command". This installs a series of root certificates
    that allows Python programs to verify secured network connections. A
    new terminal window will appear. You can now close the finder and
    terminal windows. Close the installer window as well.

Installation Complete:
<p align="center">
<img src="macos_media/image6.png" width="380" alt="Python install complete dialog"></img>
</p>

Finder Window:
<p align="center">
<img src="macos_media/image7.png" width="380" alt="Finder dialog"></img>
</p>

Output of double-clicking "Install Certificates.command":
<p align="center">
<img src="macos_media/image8.png" width="380" alt="Certificates install"></img>
</p>
>
> ![Graphical user interface, text, application Description
> automatically
> generated](./media/image6.png){width="4.457446412948381in"
> height="2.816382327209099in"}

## Guide and Python Environment
This section explains cloning the gitlab repository that contains the book and then creating a python environment so users can execute the content locally.

1. Open a terminal window and execute the following commands:
    ```
    cd ~/Documents
    mkdir fintech
    cd fintech
    git clone https://gitlab.oit.duke.edu/fintechpython/jupyternotebooks.git guide
    ```

    ```{attention} 
    You may be asked to grant privileges for Terminal to read Documents, accept.
    ```


2. In the same window, configure your git installation by executing the following commands.  Use appropriate values for your name and email address.
    ```
    git config --global user.name "Enter Your Name"
    git config --global user.email "your_email_address@duke.edu"
    git config --global credential.helper store
    ```
3. Create a Python virtual environment for the guide.  Using a specific environment for each project provides several advantages:
   - self-contained
   - reproducible
   - avoids conflicts with dependencies in other projects
   - reduces the need for administrative rights in installing code

   More information is available in Section 8 under Python Environments.

   Execute the following commands -
   ```
   cd ~/Documents/fintech/guide
   python3.11 -m venv guideenv
   source guidevenv/bin/activate
   pip install --upgrade pip setuptools wheel
   pip install -r requirements.txt
   ```

```{admonition} Using Virtual Environments
Any time you need to use a virtual environment, you will need to activate the environment. The "activation" step updates the OS environment such that Python executables and libraries point to a specific location defined for your project.  Activate the environment by executing `source guidevenv/bin/activate`.  'guidevenv' is the name of the created environment from the second line in the above command block. 
```

You can use these commands to view the guide in JupyterLab:
```
cd ~/fintech/guide
source guideenv/bin/activate
jupyter lab
```
JupyterLab should open in a browser window
<p align=center>
<img src="windows_media/GuideInitialStart.png" width=600 alt="" ></img>
</p>
Double-click on the folder 'O-Preliminaries' and then double-click on '04-JupyterNotebooks.ipynb' for the introduction to JupyterLab.


```{attention}
If Jupyter does not appear in a browser window, you can copy
and paste the URLs from the WSL terminal window. This URL looks like
http://127.0.0.1:8888/tree?token=6ed2467a75d4e8ecf5b3db880b46373f84dcc2a58dcb38df
```

## Desktop Icons
```
> cat \> \~/Desktop/startFintechShell.command \<\<EOF
>
> #!/bin/sh
>
> osascript \<\<EOF
>
> tell app \"Terminal\"
>
> do script \"cd \~/Documents/fintech510 && source
> classenv/bin/activate\"
>
> end tell
>
> EOF
>
> chmod 755 \~/Desktop/startFintechShell.command
>
> cat \> \~/Desktop/startFintechJupyter.command \<\< EOF
>
> #!/bin/zsh
>
> cd \~/Documents/fintech510
>
> source classenv/bin/activate
>
> jupyter notebook
> \--notebook-dir=\~/Documents/fintech510/fintech510-studentrepository
>
> EOF
>
> chmod 755 \~/Desktop/startFintechJupyter.command
>
> Several things were performed with those commands:

1.  We created a Python virtual environment for the class. This virtual
    environment allows us to separately manage any library installs need
    for the class. If you use Python elsewhere, the virtual environment
    will help prevent conflicts with any resources that use may have.

2.  The final two commands in the first set of commands install the
    dependencies used for the class. pip stands for Package Installer
    for Python and is the most predominantly used installer in the
    Python community.

```{=html}
<!-- -->
```
3.  The last two groups of commands create two shortcuts that you can
    start from your desktop by double-clicking on the icon.

    -   "startFintechShell" opens a new Terminal window in the
        fintech510 directory and activates the Python virtual
        environment created in the previous sets of commands. (Note: an
        issue exists were an extra window opens that had starting the
        session -- the window will have "\[Process Completed\]" as the
        last line -- you can close this window without any issues. You
        can also perform the same actions yourself by running these two
        commands in a Terminal window:

> cd \~/Documents/fintech510
>
> source classenv/bin/activate

-   The "startFintechJupyter" will start the Jupyter Notebook server and
    open a browser window to the server running on your laptop. The
    class content is in the "Notebooks" directory. You can manually
    execute this steps to start the notebooks instead in a terminal
    window:

> cd \~/Documents/fintech510
>
> source classenv/bin/activate
>
> cd fintech510-studentrepository/notebooks/
>
> jupyter notebook

## Install VSCode

a.  Follow the instructions at
    <https://code.visualstudio.com/docs/setup/mac>

> This will download an executable that you will need to move to your
> Applications folder.

b.  In a new terminal window, execute

> cd \~/Documents/fintech510
>
> source classenv/bin/activate
>
> cd fintech510-studentrepository
>
> code .
>
> Now when you re-launch VS Code it should start in this location or
> have the location available in the list of "recents".
>
> Note: If "code ." does not work in a new terminal session, follow
> these steps:

1.  Open VS Code from the Applications folder

2.  Open the Command Pallete from the View menu or type cmd-shift-p

3.  Type "shell" in the text field and select "Install 'code' command in
    PATH"

> ![](./media/image7.png){width="4.166666666666667in"
> height="0.8333333333333334in"}

4.  Repeat the above steps in "b".

```{=html}
<!-- -->
```
c.  Next, well need to install several extensions for VSCode. Along the
    left-hand navigation bar, click the "extensions: icon (looks like 4
    boxes, with the top right separated from the rest).

> ![Graphical user interface, application Description automatically
> generated](./media/image8.png){width="4.244680664916886in"
> height="1.673837489063867in"}

d.  Install these extensions: Python, C/C++, C/C++ Extension Pack,
    Jupyter, and Remote Development

That completes the installation process. In this next section, we'll
perform a series of validate your installation by running a simple
Python program.

## Install Additional C++ Resources

Install homebrew (<https://brew.sh/>). Homebrew is a package manager
that allows us to install Linux utilities onto MacOS

/bin/bash -c \"\$(curl -fsSL
<https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh>)\"

brew install catch2

# Starting VS Code 

To start VS Code, use these steps:

1.  Open a Terminal session. If you had a terminal session open prior to
    the install of VSCode, open a new session.

2.  Execute these commands in that session:

cd \~/Documents/fintech510

source classenv/bin/activate

cd fintech510-studentrepository

code .

These commands make sure that the Python environment has been activated
and you are in the correct directory. When you restart VS Code (i.e.,
from the icon on the desktop), VSCode will open up the last location by
default. VS Code also tracks what you have recently opened.

## Installation Issues

1.  Unable to install the contents of requirements.txt due to an issue
    with lxml.

> You can look at these pages for assistance:
> <https://lxml.de/installation.html> and
> <https://stackoverflow.com/questions/19548011/cannot-install-lxml-on-mac-os-x-10-9>
>
> This affects the ability to run Jupyter notebooks locally.
