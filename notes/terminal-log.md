# Terminal log: Lesson 0.1

## Task 1: Open Terminal using only the keyboard
Command:
Cmd + Space, typed Terminal, pressed Enter
Output:
(nothing)

## Task 2: Print the folder you are in right now
Command: pwd
Output: /Users/apple

## Task 3: List everything in your home folder, including hidden items
Command: ls -a
Output: Applications
Creative Cloud Files
Creative Cloud Files  blessing.dev99@gmail.com B14B253463F348020A495FC1@AdobeID
DaVinci Resolve Media
Desktop
Documents
Downloads
Library


## Task 4: Create the folder ~/code/bootcamp, then move into it
Command: mkdir -p code/bootcamp
cd code/bootcamp

Output: (nothing)

(Tasks 5 to 12 all happen inside ~/code/bootcamp.)

## Task 5: Create a file notes.txt containing one line of text
Command: echo "Hello" > notes.txt
Output: (nothing)

## Task 6: Add a second line to notes.txt without deleting the first
Command: echo "it's saturday" >> notes.txt
Output: (nothing)

## Task 7: Show the contents of notes.txt
Command: cat notes.txt
Output: Hello
it's saturday

## Task 8: Copy notes.txt to notes-backup.txt, then rename notes-backup.txt to notes-old.txt
Command: cp notes.txt notes-backup.txt
mv notes-backup.txt notes-old.txt
Output:(nothing)

## Task 9: Delete notes-old.txt
Command: rm notes-old.txt
Output:(nothing)

## Task 10: Show the permissions of notes.txt, then create a file hello.sh and make it executable
Command: ls -l notes.txt 
touch hello.sh
chmod +x hello.sh
Output: -rw-r--r--  1 apple  staff  20 Dec 19 11:28 notes.txt 
-rwxr-xr-x  1 apple  staff  0 Dec 19 11:35 hello.sh

## Task 11: Count how many items are in your home folder, using a pipe
Command: ls ~ | wc -l
Output:   26

## Task 12: Show every line in notes.txt that contains a word you choose
Command: grep -i "hello" notes.txt
Output: Hello

## Task 13: Print HOME and PATH, then create BOOTCAMP_STAGE set to 0 and print it
Command:echo $HOME
echo $PATH
BOOTCAMP_STAGE=0
echo $BOOTCAMP_STAGE
Output:/Users/apple, /Users/apple/bin:/usr/local/bin:/System/Cryptexes/App/usr/bin:/usr/bin:/bin:/usr/sbin:/sbin:/var/run/com.apple.security.cryptexd/codex.system/bootstrap/usr/local/bin:/var/run/com.apple.security.cryptexd/codex.system/bootstrap/usr/bin:/var/run/com.apple.security.cryptexd/codex.system/bootstrap/usr/appleinternal/bin:/Library/Apple/usr/bin:/Applications/VMware Fusion.app/Contents/Public
0


## Task 14: Start a long sleep in the background, find its PID, then stop it
Command:sleep 500 &
ps
kill 17260

Output:[1] 17260, PID TTY           TIME CMD
 5573 ttys000    0:00.02 -bash
 1175 ttys001    0:00.05 /bin/bash --init-file /Applications/Visual Studio Code.app/Contents/Resources/app/out/vs/workbench/c
 1252 ttys002    0:00.02 /bin/bash --init-file /Applications/Visual Studio Code.app/Contents/Resources/app/out/vs/workbench/c
 5581 ttys003    0:00.02 -bash
 5585 ttys004    0:00.02 -bash
 5589 ttys005    0:00.02 -bash
 5597 ttys006    0:00.02 -bash
 6279 ttys007    0:00.11 -bash
17260 ttys007    0:00.00 sleep 500, 
[1]+  Terminated: 15          sleep 500

## Task 15: Create an SSH key, add it to GitHub, confirm GitHub recognises you
Command:ls ~/.ssh
ssh-keygen -t ed25519 -C "macbook bootcamp"
ssh -T git@github.com
Output:ls: /Users/apple/.ssh: No such file or directory
Generating public/private ed25519 key pair
Hi Irenosen-codes! You've successfully authenticated, but GitHub does not provide shell access.
