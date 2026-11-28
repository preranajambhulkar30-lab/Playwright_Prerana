//github/gitlab/bitbucket--(all are same concept)version control tool /central reposetory
//-github/gitlab/bitbucket it also known as remote repository means whatever you try to write in your local system that want to store in the remote or vertaual location 
//to work with github/gitlab/bitbucket we need to have git installed available inside our local system
//we can install git from  -https://git-scm.com/install/windows and install
//git- it is tool used to track change in code ,it s vesrion control system
//github - is platform where git repository are store and help interms of collaboration ,it is a version control tool

/*
2 scenrio before start using github
1- you are first employee to start the automation in company or porject ---then there will be no --Reposetory
steps--1 -create a new repository on the version control tool 
2- create a project and start writing code test caseinside your local system 
3- connect project with a git repository
comand to follow -- 
1-git init -it will inititalize the new git repo inside your local system 
2-git add -it will add all the files that you have chnaged or added inside your local git area
3-git commit -m "first commit"---comit all the chnages to your local git area with the message you given 
4-git branch -M main --it will auto create 1 branch called "master"
5-git branch --list all the branches that in your local repository
6-git remote add origin https://github.com/preranajambhulkar30-lab/playwright-.git---it will add remote repository to your local repository and link it with remote repository
7-git push -u origin main--it will push the commited chnages from local master branch to remote repositor inside the master branch

4-once you start working on the project then you will follow below steps 

8-git checkoutmaster-move to the master barnch and pull the latest changes 
9-git pull -it will pull all the latest changes from the remote repository to local repository
10-git checkout -b barnach name (give and branch name ) --it will create a new branch going forward for all the new task 
11--complete writing the code and test cases and follow the git command step no 2,3 and 7(change the branch name )
#follow steps 8-11
2- if repository will alraedy existing or available -

*/
//2- if repository will alraedy existing or available -
/*git command 
step 1- git clone repository url ---clone the repository in your local system (this step you will only do first time when you join the project)
step 2-npm install -install all the dependencies(this step you will only do first time when you join the project)
step 3-git checkout -b branch name --create a new branch for  you for the task you will perform
step 4- git branch - will give you the list of all the branches  available in your local system
step 5- write test cases in your local system and save all the files 
step 6- git status - it will validate all files that you have changed what you deleted ,added , modified 
step 7- git add . -add all the change files to the local git area 
step 8-git commit -m "message"---comit all the chnages to your local git area with the message you given 
step 8.1-git checkout master -- switch to master branch in your local system 
step 8.2-git pull --pull all the latest changes from your remote master branch to local master branch 
step 8.3-git checkout feature branch --switch to the feature branch 
step 7.4-git murge master / get rebase master -- to merge code/file changes  in to master repository 
step 7.5-git rebase --continue -use this when you have conflict while murging the code and you have resolved conflict in your local 
step 9- git -u origin fetaure branch --push the commited chnages from the local feature branch to remote feature branch
step 10- goto  github and create a pull request (PR)to merge your changes to the master branch 


//follow step 3 to 10 every time you do some work on you local system 
*/


