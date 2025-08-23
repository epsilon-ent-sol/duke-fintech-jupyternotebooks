# Windows 10/11 Installation

This chapter walks you through installing several different components for software development for the FinTech program:
- Windows Subsystem for Linux (WSL)
- Python
- Standard Linux development tools (C++, git, make, ...)
- VS Code
- Programming for Financial Technology (this guide)

**Note:** Unless otherwise stated, enter commands in the WSL terminal. 
Only enter one command at a time - do not copy and paste a group of commands.

## Windows Subsystem for Linux
For Windows 10/11, the recommended environment is to use the
[Windows Subsystem for
Linux](https://docs.microsoft.com/en-us/windows/wsl/). This
environment allows developers to run and edit programs in a Linux
environment without requiring a virtual machine or dual-dual-boot
system. In industry settings, most large systems and data
processing environments run Linux-based operating systems. By using
Linux now, you'll start to gain valuable experience for your
professional work. Don't worry; your fellow students with their Mac
laptops will use their terminal environment, which will be extremely
similar to yours. (For a more complete description, there's a [History
of Unix](https://en.wikipedia.org/wiki/History_of_Unix) and
[Linux](https://en.wikipedia.org/wiki/Linux) on Wikipedia.

To install WSL 2, follow these steps adapted from
<https://docs.microsoft.com/en-us/windows/wsl/install>

1.  Press the Windows key (<span class="keys"><kbd class="key">&#8862; Win</kbd><span>) and "x" together. From the popup menu,
    select Windows PowerShell (Admin) - this may be called "Terminal". The image below for the pop-up has
    been cropped.
<p align="center">
<img src="windows_media/image2.png" width="200" alt="Windows Start Dialog"></img>
</p>
    Alternatively, press the Windows key or click the Windows icon in the
    taskbar. Then search for "powershell". Click "Run as Administrator".
<p align="center">
<img src="windows_media/image3.png" width="400" alt="Windows Start Dialog"></img>
</p>

2.  On the User Account Control screen, click "Yes" so that this app can make changes to your system:
<p align="center">
<img src="windows_media/image4.png" width="400" alt="User Account Control Dialog"></img>
</p>



3.  Once the PowerShell window opens, type `wsl --install -d Ubuntu-24.04` and hit the 'enter' key.
<p align=center>
<img src="windows_media/image5.png" width=400 alt="entering wsl --install" />
</p>

This starts the WSL installation process which takes a few minutes to
complete. This also downloads and installs Ubuntu 24.04 to run under
WSL.

4.  Once the installation is complete, you'll need to reboot your
    computer if this is the first installation of a Linux distribution. 
    (Note that the screenshot below shows Ubuntu 20.04 rather than Ubuntu 24.04; you should use and expect to see 24.04.)

<p align=center>
<img src="windows_media/image6.png" width=600 alt="" ></img>
</p>

If you have previously installed a Linux distribution, your screen will
look like -
<p align=center>
<img src="windows_media/image7.png" width=400 alt="" ></img>
</p>

and you will not need to reboot your computer and can proceed to step 6
with the new window that appears.

5.  Once your computer has been rebooted and you log back into your
    Windows account, the WSL system will continue the installation
    process for Ubuntu 24.04 LTS
<p align=center>
<img src="windows_media/image8.png" width=400 alt="" ></img>
</p>

```{attention}
If you receive a WslRegisterDistribution failed with error: 0x80370102
error, visit [https://www.thewindowsclub.com/error-0x80370102-the-virtual-machine-could-not-be-started](https://www.thewindowsclub.com/error-0x80370102-the-virtual-machine-could-not-be-started)
to look at the different possible solutions. Once you have applied the appropriate changes (most likely enabling virtualization in the BIOS and enabling the Windows Hypervisor Platform/Hypter-V feature), you'll need to start the process again by starting the Ubuntu 24.04 LTS from the start menu
```


6.  Once the installation completes you'll need to configure Ubuntu. For
    the Unix username, enter a name that corresponds to the account ID
    that you use at your organization (e.g., your NetID). You will also
    need to enter a password for the WSL environment. This password is
    used to verify the user when "root" (administrator) privileges are
    requested. We refer to this password as the "WSL password".

```
Installing, this may take a few minutes...
Please create a default UNIX user account. The username does not need to match your Windows username.
For more information visit: https://aka.ms/wslusers
Enter new UNIX username: jbs108
New password:
Retype new password:
passwd: password updated successfully
Installation successful!
To run a command as administrator (user "root"), use "sudo <command>".
See "man sudo_root" for details.

Welcome to Ubuntu 24.04 LTS (GNU/Linux 5.10.16.3-microsoft-standard-WSL2 x86_64)

 * Documentation:  https://help.ubuntu.com
 * Management:     https://landscape.canonical.com
 * Support:        https://ubuntu.com/pro

 System information as of Sun Apr 28 22:14:03 EDT 2024

  System load:  0.37               Processes:             9
  Usage of /:   0.5% of 250.98GB   Users logged in:       0
  Memory usage: 0%                 IPv4 address for eth0: 192.168.105.1661
  Swap usage:   0%

This message is shown once a day. To disable it please create the
/home/jbs108/.hushlogin file.
jbs108@DESKTOP-1T48COB:~$
```

```{attention}
If you do not have the opportunity to enter a default user (your account name will show as "root"). 
You'll need to uninstall and re-install the Ubuntu environment. You can "uninstall" the WSL environment
in the Powershell window by executing <code>wsl --unregister Ubuntu-24.04</code>

Alternatively, you can manually add a user and assign them to the sudo group:
(enter these commands as the root user in the WSL environment)
<code><pre>
adduser username
ussermod -a -G sudo username
</pre></code>

In the Powershell window, you'll need to set that user to be the default user for the environment.  Then restart WSL/Ubuntu.
<code<pre>
ubuntu2404 config --default-user username
</pre></code>
```

7.  The final line in the output will differ -- based on the user name
    you entered and the name of your laptop/workstation. This
    line is called the "command prompt". The prompt, by default,
    consists of 3 parts: the current user, the machine name, and the
    current working directory. From this command prompt, you can enter various
    commands to perform various actions within the Linux environment.

    Once the installation process completes, the following icon will be available in the Windows Start Menu.  You can click this icon to start WSL.
<p align=center>
<img src="windows_media/image9.png" width=60 alt="" ></img>
</p>

8.  At that command prompt, execute the following commands:
    ```
    sudo apt update
    sudo apt upgrade -y
    sudo apt install -y --no-install-recommends wslu
    ```
    These commands first update the list of available software for Ubuntu. Next, we update the currently installed software to the latest versions.  Finally, we install a utility that we can use to retrieve the username of the user logged into the primary Windows environment. 

    You will need to utilize the WSL password from step 6.

    ```{hint}
    To reach your Windows C: drive from within the WSL environment, use `/mnt/c/` as the start of the directory path.
    ``` 

9. While Ubuntu 24.04 contains Python 3.12, some components are not installed. The following line installs all of the Python 3.12 components.  
   ```
   sudo apt install python3.12 python3.12-full -y
   ```

10. Validate the installation by executing `python3.12 --version` from the command line. You should see a response similar to -
    ```
    Python 3.12.3
    ```

11. Install the general development tools for Ubuntu:
    ```
    sudo apt install build-essential gdb -y
    ```

12. Clone this guide locally
    ```
    cd
    mkdir fintech
    cd fintech
    git clone https://gitlab.oit.duke.edu/fintechpython/jupyternotebooks.git guide
    ```
    These commands created a "fintech" directory in your home directory within WSL. Then underneath the fintech directory, a "guide" directory was created.  This directory contains - 
    - major sections of the guide, which are separated into directories starting with a number
    - several files exist to help build the static version of the book
    - the static version of the book is in the "public" directory
    - requirements.txt contains the dependencies to execute the notebooks locally as well as to generate the book.

13. Configure your git installation. Change the values appropriately
    ```
    cd ~/fintech/guide
    git config --global user.name "Enter Your Name"
    git config --global user.email "your_email_address@duke.edu"
    git config --global credential.helper store
    ```

14.  Next, we need to install the Python environment for the guide. Using a specific environment for each project provides several advantages:
        - self-contained
        - reproducible
        - avoids conflicts with dependencies in other projects
        - reduces the need for administrative rights in installing code

More information is available in Section 8 under Python Environments.

    ```
    cd ~/fintech/guide            # you may already be in this directory
    python3.12 -m venv venv
    source venv/bin/activate
    pip install --upgrade pip setuptools wheel
    pip install -r requirements.txt
    ```

```{admonition} Using Virtual Environments
Any time you need to use a virtual environment, you will need to activate the environment. The "activation" step updates the Linux environment so that Python executables and libraries point to a specific location defined for your project.  Activate the environment by executing `source venv/bin/activate`.  'venv' is the name of the created environment from the second line in the above command block. 
```

You can use these commands to view the guide in JupyterLab:
```
cd ~/fintech/guide
source venv/bin/activate
jupyter lab
```
JupyterLab should open in a browser window
<p align=center>
<img src="windows_media/GuideInitialStart.png" width=600 alt="" ></img>
</p>
Double-click on the folder 'O-Preliminaries' and then double-click on '05-JupyterNotebooks.ipynb' for the introduction to JupyterLab.


```{admonition} Browser does not Open
If Jupyter does not appear in a browser window, you can copy
and paste the URLs from the WSL terminal window. This URL looks like
http://127.0.0.1:8888/lab?token=6ed2467a75d4e8ecf5b3db880b46373f84dcc2a58dcb38df
```

```{admonition} Jupyter Lab Session State
Jupyter Lab will re-open the files that were left open from the previous session as well as 
set the open directory to the one used previously.

To reset the session state to the default, use `/lab?reset` after the port number in the URL.
<http://127.0.0.1:8888/lab?reset>
```

15. Next, create a shell script to start the JupyterLab server from the home directory in WSL. Later, we will create a shortcut on your Desktop to start JupyterLab.
    ```
    cat > ~/startJupyter.sh << EOF
    #!/bin/bash
    source ~/fintech/guide/venv/bin/activate
    jupyter lab --notebook-dir=~/fintech/guide
    EOF

    chmod 755 ~/startJupyter.sh
    ```
    Note: The initial five lines use a "[here document](https://tldp.org/LDP/abs/html/here-docs.html)" to create a file in your home 
    directory. You should copy and past these five lines together.
    The last line uses the Linux command "[chmod](https://tldp.org/LDP/GNU-Linux-Tools-Summary/html/x9543.htm)" to set
    execute permissions on the file.

    To view the guide within JupyterLab, start WSL. Then, in the terminal, type `~/startJupyter.sh` and hit enter.

```{attention}
If JupyterLab does not start properly and the terminal contains this message at the bottom of the output: `Running as root is not recommended. Use --allow-root to bypass.`, you can fix this condition in three ways:
1. Add the `--allow-root` flag to the end of the `jupyter lab` line. While this is the simplest solution, it does leave your computer vulnerable to mistakes and attacks executed within JupyerLab.  Since the program executes as the administrative (root) user, the notebook will have full authority to change anything both within the WSL environment as well as within the Windows environment as files can easily be modified through the `/mnt/c` path to access the Windows system.  While attacks are mitigated by JupyterLab only listening to requests that originate from your own computer, it's still inadvisable to execute systems in this manner.
2. Fix your WSL installation such that `root` is no longer the default user.  Open a PowerShell terminal and execute: `ubuntu2404.exe config --default-user <ID>`. Replace `<ID>` with the ID you created in step 6. Close all WSL terminal windows. Restart WSL. You should be able to start these instructions again at step 12.
3. After we install VS Code, you can view and execute the guide's notebooks in that tool.
```

To stop Jupyter Lab, you can use either of these methods:
1. Within the browser window, click "File" and then "Shut Down". 
   <p>
   <img src="windows_media/shutdownJupyterLab.png" width=300 alt="" ></img>
   </p>
2. Activate (click in) the terminal or Powershell window that is running Jupyter Lab. Type
   <span class="keys"><kbd class="key-ctrl">Ctrl</kbd><span>+</span><kbd class="key-c">c</kbd></span>.  Then press 
   <span class="keys"><kbd class="key-y">y</kbd></span> to confirm the shutdown.
   <p>
   <img src="windows_media/shutdownJupyterLabViaTerminal.png"  alt="" ></img>
   </p>

## VSCode
1.  Follow the instructions at
    <https://code.visualstudio.com/docs/setup/windows>

    This will download an installer that you will need to execute. You can
    accept the defaults. On the "Select Additional Tasks" panel, you may
    want to select some of the other items such as creating a desktop icon or adding actions to Explorer's context menu.

2.  Launch VSCode.

3.  Next, we need to install several extensions for VSCode. Along the
    left-hand navigation bar, click the "extensions" icon (looks like 4
    boxes, with the top right separated from the rest).

<p align=center>
<img src="windows_media/image10.png" width=400 alt="" ></img>
</p>

4.  Install the following extensions: Python, Python Extension Pack, Jupyter, C/C++, and Remote Development. Once this is complete, close VS Code.

5.  Close your Ubuntu/WSL terminal window and start a new one. In the
    terminal, run these commands:
    ```
    cd ~/fintech/guide
    code .
    ```
    This last step can be repeated to start VSCode whenever you need. You can also start VSCode from Windows and you should be able to access the fintech/guide folder. By default, VSCode opens the last folder location. The folder should also be available in the "Recent" section on the Welcome screen.

6.  You must install the following extensions into the WSL
    environment. Click on the extensions icon. You should see a button
    under your "Local -- Installed" extensions to install that extension
    in WSL. Ensure the following are installed in the WSL
    environment: Python, Python Extension Pack, C/C++, and Jupyter.

### Starting VS Code 
Use these steps as needed to start VS Code.
1.  Open Ubuntu / WSL.
2.  Execute these commands in that session:
    ```
    cd ~/fintech/guide
    code .
    ```
    The primary concern when starting VSCode is to ensure both the guide's notebooks (i.e., the code) and the virtual environment are available from directory in which you start VSCode.

    ```{attention}
    For those installing the class environment on Windows and who receive the following error message when executing "code .",
    <code><pre>
    Command 'code' not found, but can be installed with
    snap install code
    </pre></code>

    One possibility is that you did not install the "Remote Development" Extension for VS Code.  
    In Windows, start VS Code, go to the Extensions tab along the left side, and then install 
    "Remote Development".  (Several other extensions need to be installed.) 
    Then restart your Ubuntu terminal window (close and then start WSL/Ubuntu again).  
    Try executing <code>code .</code> again.

    The "snap install code" is not the correct solution and will not fix this issue.

    Once VS Code starts, install the extensions listed in Step 6 just above into WSL/Ubuntu environment in VS Code.
    ```

3.  The last commands opens VSCode in the fintech/guide folder. The window
    should look similar to -
    <p align=center>
        <img src="macos_media/vscode-welcome.png" width=600 alt="" ></img>
    </p>


For more details on Python environments within VSCode, visit
<https://code.visualstudio.com/docs/python/environments>


## Desktop Shortcuts

Optionally, you can create desktop shortcuts to start Jupyter Notebooks
and VS Code in the correct locations.

### JupyterLab:

1. Right-click on your desktop. Select New -> Shortcut
<p align=center>
<img src="windows_media/image12.png" width=400 alt="" ></img>
</p>

2. For "Type the location of the item:", enter (all as one line)
   ```
   C:\Windows\System32\wsl.exe bash -c "cd ~/fintech/guide && source venv/bin/activate && jupyter lab"
   ```
<p align=center>
<img src="windows_media/image13.png" width=400 alt="" ></img>
</p>
  

3.  Click "Next". For "Type a name for this shortcut:", you can use a
    name of your choice.
<p align=center>
<img src="windows_media/image14.png" width=400 alt="" ></img>
</p>

4.  Click "Finish". You should have a new Desktop icon:
<p align=center>
<img src="windows_media/image15.png" width=60 alt="" ></img>
</p>

5.  Double-click on the icon to start Jupyter Notebooks. The first time
    you may be asked which browser to use. Select either Edge or Chrome.
    If a browser window does not appear, copy and paste one of the links
    in the logs within the console window that was opened into your
    browser:

<p align=center>
<img src="windows_media/image16.png" width=600 alt="" ></img>
</p>

```{attention}
If the shortcut does not work, you should try running the shortcut command manually in a Powershell window.
1. Right-click on the shortcut and select properties.
2. Copy the text in the Target text box.
3. Open a Powershell window.
4. Paste the target text into the Powershell window and execute the command. Examine the output to see the 
   see any issues that occur. From these issues, you should be able to find a possible solution.  Web
   searches are often helpful.

For example, if you see a message similar to "/bin/ash: bash: not found" or 
"bash: line 1: cd: /home/username/fintech/guide: No such file or directory", 
it's possible that Ubuntu 24.04 is not your default WSL distribution, and the system is attempting to run the
command in another environment. To fix this, execute the following command in a Powershell window to change
the default WSL distribution to Ubuntu 24.04: `wsl -s Ubuntu-24.04`
```

### VSCode

Repeat the above steps, but in "Type the location of the item:" use
```
C:\Windows\System32\wsl.exe bash -c "cd ~/fintech/guide && code ."
```

## WSL Notes

### Forgotten Password
If you forget your password within WSL (this is needed to execute `sudo` or install software, you can restart the password 
by creating a new WSL session as the root user.
1. In the command window or Powershell, execute `wsl -u root`.
2. Enter `passwd username` where the username is the ID you use within WSL. If you followed the instructions above, this
   would be your Duke NetID.
3. Enter your new password at the prompts
4. Enter `exit` to leave this WSL session.

