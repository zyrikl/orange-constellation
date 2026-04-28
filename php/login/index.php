<head>
    <meta charset="utf-8" />
    <link rel="stylesheet" href="../styles/login.css" />
    <title>Login</title>
</head>
<form method="POST" target="_self">
    <?php if (isset($failed)) { ?>
        <div id="login-bad">Bad password.</div>
    <?php } ?>
    <h1>Login</h1>
    <input name="username" placeholder="Username" type="text" required /><br />
    <input name="password" placeholder="Password" type="password" required /><br />
    <input type="submit" value="Go" />
</form>