# USER GUIDE

### CONTENTS
- [App Description](#app-description)
  - [Purpose](#purpose)
- [Try the app](#try-the-app)
- [Features](#features)
  - [Users](#users)
  - [Products](#products)
  - [Roles](#roles)

## <u>App Description</u>
<a id="purpose"></a>

**<u>PURPOSE</u>**
<br />
This application is aimed at restaurants, primarily in Africa, where stock, sales and staff are mostly tracked manually. The app replaces this with a single digital system, giving owners a clear overview and reducing errors and waste.


## <u>Try the app</u>
<a id="try-the-app"></a>
**Live version:** [INSERT DEPLOYED URL](https://example.com)

**Test logins**

| Username      | Email               | Password    | Role |
| ------------- | ------------------- | ----------- | ---- |
| Test User One | testuser1@gmail.com | testuserone | User |
| Test User Two | testuser2@gmail.com | testusertwo | User |

Two test users are registered, so you can verify that a user can only manage their own account from their own single view page.

## <u>Features</u>
<a id="features"></a>

**<u>USERS</u>**
<a id="users"></a>
<br />
Create an account from the create account page:

![Registration page](/src/docs_images/user_guide/register_user.png)<br />
<sub><i>Register user</i></sub>

<br />

If the user already exists, they can log in from the main route instead:

![Login page](/src/docs_images/user_guide/login_user.png)<br />
<sub><i>Login user</i></sub>

<br />

Once authenticated, a user can view the single view page of all users. On their own single view page, they can also update their username and e-mail, or delete their account.

![User single view page](/src/docs_images/user_guide/single_view_page.png)<br />
<sub><i>User single view</i></sub>

<br />

**<u>PRODUCTS</u>**
<a id="products"></a>
<br />
Any authenticated user can update the stock of a product. No admin rights are required.

![Stock single view page](/src/docs_images/user_guide/product_single_view_page.png)<br />
<sub><i>Product single view</i></sub>

<br />

**<u>ROLES</u>**
<a id="roles"></a>
<br />
This is a beta version. There are no admin-specific features or roles yet, so all users have the same permissions.

<br />

**NAVIGATION**
* [User Guide](#user-guide)
* [Developer Guide](/docs/DEVELOPER_GUIDE.md)
