# Python Virtual Environments
Virtual environments are isolated Python environments that allow you install and
manage Python packages separately from your system's global Python installation.
Additionally, they enable developers to create an isolated environment for each project, 
ensuring that dependencies do not conflict with one another.  Without virtual environments, 
installing and managing dependencies can lead to conflicts and compatibility issues both 
for the system as a whole as well as for different projects.

While several alternatives exist for managing virtual environments, our recomendation is to 
use [venv](https://docs.python.org/3/library/venv.html) and [pip](https://pip.pypa.io/). 
venv is part of the [Python Standard Libray](https://docs.python.org/3/library/index.html) while 
pip is the standard tool to install packages from [PyPI](https://pypi.org/), the standard/default 
location for Python packages. Both of these tools have been included with Python by default
since Python 3.3.  venv is lightweight and straightforward to use - providing essential 
functionality for creating isolated environments without unnecessary complexity.

## Creating a Virtual Environment
To create a virtual environment using `venv`, open a terminal or command prompt and navigate to your project directory. Then, execute the following command:
```
python3.12 -m venv <env_name>
```
Replace `<env_name>` with the desired name for your virtual environment. While you can choose your own name, we 
recommend using "venv". The official docs.python.org's tutorial on venv suggests using .venv as the name
within the rationale that the name keeps the directory typically hidden in your shell and thus out of the way while giving it a name that explains why the directory exists. However, hiding the directory can also be problematic. From our perspective,
the visibility of seeing the folder with default directory listings is an advantage.

```{note}
Replace python3.12 with the appropriate version of Python installed as part of this guide's preliminaries.  You may also need
to change this in other commands on this page.
```

## Activating the Virtual Environment
After creating the virtual environment, you need to activate it. Activation sets up the appropriate environment variables so that when you use pip to install packages, they are installed within the virtual environment.

```bash
source <env_name>/bin/activate
```
Once you have activated the environment can use `python`, `python3`, or `python3.12` to execute the interpreter. 

You will also see the command prompt:
```bash
(<env_name>) user@machine directory %
```

You must activate the virtual environment every time you open a new terminal session when working on your class work/project.

## First Activation
As soon as you activate a virtual environment for the first time, you should also upgrade pip and install two support tools: setuptools and wheel. `setuptools` facilitates the installation of Python packages by providing tools and utilities for packaging, distributing, and installing Python software. Some Python packages may require features in this package. `wheel` provides capabilities for binary installations of Python packages, reducing the need to compile during installation.
```bash
pip install --upgrade pip setuptools wheel
...
Successfully installed pip-24.0 setuptools-69.5.1 wheel-0.43.0
```

## Deactivating the Virtual Environment
To deactivate the virtual environment and return to the global Python environment, execute the following command:
```bash
deactivate
```

## Version Control System (Git) Considerations
When using a version control system (e.g., [git](4-Git-Introduction.md)), add the virtual environment directory to
the "ignore" file for the system. For git, this is the`.gitignore` file.  Add `venv/**` to the file by executing
this command in the same directory in which your virtual environment directory resides: (replacing `<env_name>` with the
name of your virtual environment.)
```bash
echo "<env_name>/**" >> .gitignore
git add .gitignore
git commit -m "Updated .gitignore to exclude virtual environment from git repository"
```
Follow this best practice  for a number of reasons:
- Virtual environments contain environment-specific files and directories, such as installed packages, cached files, and interpreter settings. These files are not essential to the project's source code and may vary between developers or environments. Including the virtual environment directory in .gitignore prevents these environment-specific files from being inadvertently versioned, reducing repository bloat and potential conflicts.
- Excluding the virtual environment from version control ensures that the repository focuses on the project's source code and essential configuration files. This improves repository clarity and maintainability by keeping irrelevant files out of version history.
- Facilitates reproducible builds, by having developers specify project dependencies in a configuration file such as requirements.txt or [pyproject.toml](https://packaging.python.org/en/latest/guides/writing-pyproject-toml/).

## Installing packages
With the virtual environment active, you can install packages using pip. For example, to install the [requests](https://requests.readthedocs.io/) package, execute:
```bash
pip install requests
```
This installs the `requests` package within the virtual environment, keeping it isolated from your system-wide Python installation or other projects.

While typically not necessary, you can install specific version of a package with pip.  Just follow the package name with `==` and the version number. The following installs version 1.3.2 of *package_name*.
```bash
pip install package_name=1.3.2
```
You can use comparison operators such as `>=` or `<=` to specify a range of versions for that package that pip will use to select for installation.
```bash
pip install package_name>=1.3.2
pip install package_name<=2.1.0
```
You can also use the `~=` operator to specify a range of compatible versions. The follow installs any version
of *package_name* that is compatible with version 3.0:
```bash
pip install package_name~=3.0
```

## requirements.txt

A requirements.txt file lists all the dependencies of your project along with their versions. This file is crucial for replicating the environment on another machine or for deployment. Here's how to create and maintain it:

Generating requirements.txt:While your virtual environment is activated, use pip to freeze the current state of dependencies into a requirements.txt file:
Copy code
pip freeze > requirements.txt
Installing Dependencies from requirements.txt:To install dependencies listed in requirements.txt, navigate to your project directory, activate the virtual environment, and execute:
Copy code
pip install -r requirements.txt
Updating requirements.txt:As you add or update dependencies in your project, remember to update requirements.txt accordingly. You can do this by running the pip freeze command again and redirecting the output to requirements.txt.





It doesn’t have to be named requirements.txt
pip install -r requirements.txt
-r means to read
requirements.txt is just an arbitrary text file named out of convention




### Repeatability
pip freeze

### Including additional files
6) requirements.txt can contain other requirements.txt files
Let’s say we have a 2 requirements.txt files

requirements.txt
requirements_windows.txt
requirements.txt contains the main stuff
requirements_windows.txt contains specialized windows libraries
Since we want requirements_windows.txt to also contain the stuff inside requirements.txt, we can do this. In requirements_windows.txt:

library-one
library-two
-r requirements.txt
library-one and library-two will be installed
everything in requirements.txt will also be installed

## Supply-Chain Issues and Security

Secure installs
By default, pip does not perform any checks to protect against remote tampering and involves running arbitrary code from distributions. It is, however, possible to use pip in a manner that changes these behaviours, to provide a more secure installation mechanism.

This can be achieved by doing the following:

Enable Hash-checking Mode, by passing --require-hashes

Disallow source distributions, by passing --only-binary :all:

https://pip.pypa.io/en/latest/topics/secure-installs/

Security Best Practices for Python Developers
Use the latest version, where possible: Regularly update your Python dependencies and libraries to the latest stable release to benefit from enhanced security and performance improvements.
Monitor security vulnerabilities: Utilize tools like Safety to monitor your codebase for known vulnerabilities across all dependencies.
Shift Left Security: Monitoring at CI/CD and beyond is often too late. By using Safety to identify vulnerabilities at the developer machine level, we help to prevent vulnerabilities from reaching CI/CD or Production. 
Limit the use of unpopular packages: Minimize dependency on unverified third-party libraries to mitigate potential security risks. By employing Safety Gateway, we can set policies that prevent the installation of malicious packages or packages that don’t meet the security criteria of your organization.
Enforce access management: Establish proper authentication and authorization mechanisms and manage user roles within your development process.
Embrace code peer reviews: Encourage your development team to review each other’s code, helping to identify security vulnerabilities and improve code quality collectively.


pip install safety

safety scan   / check

https://safetycli.com/resources/plans


## venv Alternatives

### conda


```{note}
We explicitly recommend not to utilize Anaconda. By default, [over 250 packages](https://docs.anaconda.com/free/anaconda/pkg-docs/) 
are installed into the environment. This makes is difficult to determine which packages are actually in use by a project 
as well as possible conflict/compatibility issues if new pacakges need to be added.

Rather, you should explicitly start with an empty environment and add the packages required for the current project.
```

### poetry
### 
### virtualenv
virtualenv can create virtual environments for other versions of Python, which it locates using the PATH environment variable. It also provides convenient features for configuring, maintaining, duplicating, and troubleshooting virtual environments. F

### pipenv

## Additional Resources
[Python Packaging User Guide/Installing Packages](https://packaging.python.org/en/latest/tutorials/installing-packages/)


  - use conda if you need specific versions, especially older versions of Python, put then use
    pip to install dependencies.  

  - virtualenv was predominantly used in older Python releases. venv has overtaken it
  - pipenv - has gotten a lot of press and web searches will come back with results stating that it's the ope
    to use.  2021-2022.  More recent posts will complain about issues
  - best practices
    -- always use an environment
    -- requirements.txt file
       -- soome practices: https://levelup.gitconnected.com/6-things-i-wish-i-knew-earlier-about-requirements-txt-1f89b689f362
  - Installing conda: https://conda.io/projects/conda/en/latest/user-guide/install/index.html

## Summary
Virtual environments, coupled with venv and pip, are indispensable tools for Python developers. They streamline dependency management, ensure project isolation, and enhance portability. By mastering these tools and practices, you can maintain clean, organized, and reproducible Python projects.