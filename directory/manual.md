D E V E L O P M E N T     M A N U A L





(Common Language Section)

1. UNAUTHENTICATED

After installation and before a success sign-up or sign-in, no user is detected.

If this unsigned entity tries to open the app, then they would instead encounter the page consists of authenticate and close buttons. 

Shall the unsigned entity press the close buttons, the app will be closed immediately and the cache clearing is done automatically (if possible).

2. AUTHENTICATION

If the party press the sign-up button, there will be a pop-up window in which they will be required to insert e-mail, username, and password. In the same window there is also option for using one's Google or Meta account, with shared username and email address.

The unauthenticated entity will be required to re-enter their password. 

If the re-inserted password is correct, but the combined data inserted already stored within the global database, then the flag will be changed from "UNAUTHENTICATED" to "AUTHENTICATED", then the user will be directed right into the main page. 

If the re-inserted password is correct, and the email is yet registered within the global database, then their inserted data will be saved within the database, with only email is inserted to the global database. From email address in the global database, an OTP that contains "CREATED" flag will be generated and send automatically into the local app, in which the app will recognize the flag and lets the user access the main page. 

Else, the access to the app would be blocked until the user inserts the correct password OR inserts another email and inserts the correct password (in case the inserted email is already registered in the global database).

Note : This app strictly follows the "One E-Mail, One User" guideline. 


4. FORGET PASSWORD

Press this, and the app will automatically sends an OTP contains request to the global database which leads to the "facade" of the global database. 

From there, the facade sends a heavily encrypted request code to the global database. 

The request is to search the inserted email address to make sure the email address is truly registered within the global database. 

If it does exists, then the global database will send a heavily encrypted request code to the facade, in which the facade will change the password, then double the protections, and then automatically generates two different messages, an OTP to the mailbox of the user's inserted email, and a flag to the app to make the app opens the OTP code field window, in which the user has to correctly insert the sent OTP via email. 

If the OTP inserted is correct, then there will be a window to change the password. Assume the user inserts the new password correctly and the password is different than the previous one, the newer password will be saved and the older password is deleted permanently. 

5. LOG OUT

Press this, and the flag becomes "UNAUTHENTICATED" and therefore all access would be terminated until the flag becomes "AUTHENTICATED" by a successful authentication.


6. USER PROFILE 

User's email address is unique and unchangeable. Stored within the local app's database and within the global database. 

Username and password are not unique for every users. Username and password are changeable, but in certain modified environment (like in companies or academic) the change might require permit from people with higher access of control. Stored only in local app's database. 



Note 

Session : A state where user can access (within their limits) the app's features. A session is only valid as long as the flag is "AUTHENTICATED". If no, the session will be terminated. Therefore, a session lasted from a succesful authentication to the logout OR a successful authentication to the deletion of the user's account. 

User could set whether the app would automatically logout if the user closes the app OR not automatically (could only logout by pressing the eponymous button). 




