# Windows Installation

## Windows Subsystem for Linux

For windows, the recommended environment for this class is to use the
[Windows Subsystem for
Linux](https://docs.microsoft.com/en-us/windows/wsl/) (WSL). This
environment allows developers to run and edit programs in a Linux
environment without requiring a virtual machine or dual-dual-boot
system. In industry settings, you will find most large systems and data
processing environments run within some sort of a Linux server. By using
Linux now, you'll start to gain valuable experience for your
professional work. Don't worry, your fellow students with their Mac
laptops will be using their Terminal environment which will be extremely
similar to yours. (For a more complete description, there's a [History
of Unix](https://en.wikipedia.org/wiki/History_of_Unix) and
[Linux](https://en.wikipedia.org/wiki/Linux) on Wikipedia.

To install WSL 2, follow these steps which were taken from
<https://docs.microsoft.com/en-us/windows/wsl/install>

1.  Press the Windows key () and "x" together. From the popup menu,
    select Windows PowerShell (Admin). The image below for the popup has
    been cropped.
<p align="center">
<img src="windows_media/image2.png" width="200" alt="Windows Start Dialog"></img>
</p>


Alternatively, press the windows key or click the windows icon in the
task bar. Then search for "powershell". Click "Run as Administrator".
<p align="center">
<img src="windows_media/image3.png" width="400" alt="Windows Start Dialog"></img>
</p>

2.  On the User Account Control screen, click "Yes" so that this app can
    make changes to your system:
<p align="center">
<img src="windows_media/image4.png" width="400" alt="User Account Control Dialog"></img>
</p>



3.  Once the PowerShell window opens, type wsl \--install -d
    Ubuntu-22.04 and hit the 'enter' key.
<p align=center>
<img src="windows_media/image5.png" width=400 alt="entering wsl --install" />
</p>

This starts the WSL installation process which takes a few minutes to
complete. This also downloads and installs Ubuntu 22.04 to run under
WSL.

4.  Once the installation is complete, you'll need to reboot your
    computer if this is the first installation of a Linux distribution.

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
    process for Ubuntu 22.04 LTS

![](./windows_media/image8.png){width="5.594530839895013in"
height="0.7501049868766404in"}

> If you receive a WslRegisterDistribution failed with error: 0x80370102
> error, visit
> <https://www.thewindowsclub.com/error-0x80370102-the-virtual-machine-could-not-be-started>
> to look at the different possible solutions. Once you have applied the
> appropriate changes (most likely enabling virtualization in the BIOS
> and enabling the Windows Hypervisor Platform/Hypter-V feature), you'll
> need to start the process again by starting the Ubuntu 20.04 LTS from
> the start menu

6.  Once the installation completes you'll need to configure Ubuntu. For
    the Unix username, enter a name that corresponds to the account ID
    that you use at your organization (e.g., your NetID). You will also
    need to enter a password for the WSL environment. This password is
    used to verify the user when "root" (administrator) privileges are
    requested. We refer to this password as the "WSL password".

> Installing, this may take a few minutes\...
>
> Please create a default UNIX user account. The username does not need
> to match your Windows username.
>
> For more information visit: https://aka.ms/wslusers
>
> Enter new UNIX username: jbs108
>
> New password:
>
> Retype new password:
>
> passwd: password updated successfully
>
> Installation successful!
>
> To run a command as administrator (user \"root\"), use \"sudo
> \<command\>\".
>
> See \"man sudo_root\" for details.
>
> Welcome to Ubuntu 22.04.2 LTS (GNU/Linux
> 5.10.16.3-microsoft-standard-WSL2 x86_64)
>
> \* Documentation: https://help.ubuntu.com
>
> \* Management: https://landscape.canonical.com
>
> \* Support: https://ubuntu.com/advantage
>
> This message is shown once a day. To disable it please create the
>
> /home/jbs108/.hushlogin file.
>
> jbs108@DESKTOP:\~\$

7.  The final line in the output will differ -- based on the user name
    you entered as well as the name of your laptop/workstation. This
    line is called the "command prompt". The prompt, by default,
    consists of 3 parts: the current user, the machine name, and the
    current working directory. From this command prompt, you can enter a
    wide variety of commands to perform various actions within the Linux
    environment.

8.  At that command prompt, execute the following command:

sudo apt update && sudo apt install -y \--no-install-recommends wslu

This command requires you to enter the WSL password from step 6 and installs a utility that we can use to retrieve the username of the user logged into the primary windows environment.

> **Note:** To reach your Windows C: drive from within the WSL
> environment, use /mnt/c/ to start the directory path.
