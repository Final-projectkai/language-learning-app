Set shell = CreateObject("Shell.Application")
Set fileSystem = CreateObject("Scripting.FileSystemObject")
appPath = fileSystem.BuildPath(fileSystem.GetParentFolderName(WScript.ScriptFullName), "index.html")
shell.ShellExecute appPath, "", "", "open", 1
