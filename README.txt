files created while trying to convert the notebooks into a
complete Jupyter book.

Pretty straightforward, but looks like the notebooks need to exist within this
directory.

When closer to being done, this should make a good starting point for what we need

Can either copy this content into notebook, or copy all of notebooks into here...
Probably prefer moving this into notebooks, but let's keep that space as working
for the notebooks right now.

To create the single HTML:
jupyter-book build --all . --builder singlehtml

To publish on gitlab
may need to set a variable to hide debugger messages
jupyter-book build --all . --builder html
copy to public directory

Note: When printing to a PDF, will need to increase the font size used by the browser


raises-exception
hide-output

hide-cell: hides the entire cell, both input and output


Can also use "remove", which takes it away from output


Put this on input cells
 raises-exception and remove-output


Convert MS Word Documents to markdown:
pandoc -f docx -t markdown "WSL-Installation.docx" -o "wsl.md" --extract-media .

------------------
Programmatically open a terminal window.

from IPython.display import HTML
HTML('<a href="", data-commandlinker-command="terminal:create-new">Test command</a>')

