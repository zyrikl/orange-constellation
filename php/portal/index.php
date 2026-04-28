<head>
    <meta charset="utf-8" />
    <title>Portal</title>
</head>
<?php
    require "../login/protect.php";
?>
<h1>Welcome to your portal, <?= $_SESSION["username"] ?>.</h1>